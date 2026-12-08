/// <reference lib="dom" />
import { expect, test, type Page } from '@playwright/test'
import { defaultSettings, emptyLocal } from '../src/core/defaults'
import { initialGame, XP } from '../src/core/game'
import { guidancePreferences } from '../src/core/guidance'
import type { BedtimePromptState } from '../src/platform/bedtimePrompt'
import type { Settings } from '../src/core/types'
import type { DiagnosticExport } from '../src/core/diagnostics'
import { seedRecords, storedRecord } from './helpers/storage'

const START = Date.parse('2026-11-06T23:30:00+01:00')
const TEXT = 'Deine geplante Einschlafzeit ist erreicht. Du entscheidest, wie du weitermachst.'
interface SqlRow { collection: string; id: string; data: string; updated_at: number; deleted: number; dirty: number }
interface BedtimeProbe {
  state: BedtimePromptState
  calls: { method: string; options: Record<string, unknown> }[]
  records: SqlRow[]
  holdNextRead: boolean
  pendingReads: number
  release: (() => void)[]
  effectsCompleted: number
  pendingStartup: boolean
  releaseStartup?: () => void
  grant: (granted: boolean) => void
  phase: (phase: BedtimePromptState['phase'], reason?: string) => void
  appActive: (active: boolean) => void
}

/** Kontrollierte Capacitor-/SQLite-Brücke. Dies prüft weder Android-Overlays noch Entsperrung am Gerät. */
async function nativeBedtime(page: Page, options: { granted?: boolean; delay?: number; daytime?: boolean; waiting?: boolean; diagnostics?: boolean; followUps?: boolean; overlayEnabled?: boolean; quiet?: boolean; strict?: boolean; onset?: boolean; measurementActive?: boolean } = {}) {
  const settings = { ...defaultSettings('2026-11-06'), onboarded: true }
  settings.sleep.onsetEstimationEnabled = options.onset === true
  settings.sleep.fallAsleepMin = options.delay ?? 15
  settings.sleep.bedtimePromptEnabled = options.overlayEnabled ?? true
  settings.sleep.bedtimeFollowUpsEnabled = options.followUps ?? false
  if (options.strict) settings.guidance = { ...guidancePreferences(), enabled: true, pcLock: true, eveningEscalation: true }
  if (options.diagnostics) { settings.alarm.qrSecret = 'PRIVATE_QR'; settings.routines.morning[0]!.title = 'PRIVATE_STEP'; settings.support.windDown.activity = 'PRIVATE_THOUGHT' }
  const now = options.daytime ? Date.parse('2026-11-06T10:00:00+01:00') : START
  await page.clock.setFixedTime(new Date(now))
  await page.addInitScript(({ settings, local, game, options, now }) => {
    const listeners = new Map<string, { event: string; callback: (value: unknown) => void }>()
    let listenerId = 0
    let session = 0
    const initial: BedtimePromptState = { phase: options.quiet ? 'quiet' : options.waiting ? 'waiting' : 'idle', overlayPermission: options.granted ?? false, exact: true, ...(options.quiet ? { sessionId: 'quiet-session', quietDueAt: now, quietUntilAt: now + 7200_000, quietVisible: true, quietReady: true } : options.waiting ? { sessionId: 'existing-session', dueAt: now + 900_000 } : {}) }
    const cachedState = localStorage.getItem('bedtime-native-fixture')
    const alarm = { ringing: false, snoozed: 0, exact: true, mainConfirmed: true, preWakeConfirmed: true, scheduledAt: Date.parse('2026-11-07T06:30:00+01:00') }
    const savedRecords = localStorage.getItem('bedtime-sqlite-fixture')
    const records: SqlRow[] = savedRecords ? JSON.parse(savedRecords) as SqlRow[] : [
      { collection: 'settings', id: 'main', data: JSON.stringify(settings), updated_at: now, deleted: 0, dirty: 0 },
      { collection: 'meta', id: 'local', data: JSON.stringify(local), updated_at: now, deleted: 0, dirty: 0 },
      { collection: 'game', id: 'main', data: JSON.stringify(game), updated_at: now, deleted: 0, dirty: 0 },
    ]
    const persistState = () => localStorage.setItem('bedtime-native-fixture', JSON.stringify(probe.state))
    const changed = () => { persistState(); for (const listener of listeners.values()) if (listener.event === 'bedtimePromptChanged') listener.callback({ ...probe.state }) }
    const probe: BedtimeProbe = {
      state: cachedState ? JSON.parse(cachedState) as BedtimePromptState : initial,
      records, calls: [], holdNextRead: false, pendingReads: 0, release: [], effectsCompleted: 0, pendingStartup: false,
      grant(granted) { probe.state.overlayPermission = granted; changed() },
      phase(phase, reason) { probe.state = { ...probe.state, phase, reason }; changed() },
      appActive(isActive) { for (const listener of listeners.values()) if (listener.event === 'appStateChange') listener.callback({ isActive }) },
    }
    const bedtime = ['getBedtimePromptState', 'startBedtimePrompt', 'stopBedtimePrompt', 'ackBedtimePrompt', 'openOverlayPermissionSettings']
    const common = ['getAlarmState', 'getAlarmDiagnostics', 'getDiagnosticJournal', 'getSmartWakeState', 'reportSleepPromptVisibility', 'syncAlarmConfig', 'syncReminders', 'drainReminderActions', 'ackReminderActions', 'setReminderFocus', 'updateWidget', 'getGeofenceState', 'ackGeofenceSuggestions', 'stopSpeaking']
    const observableActions = ['testAlarm', 'playTestTone', 'stopAlarm', 'snoozeAlarm', 'startSmartWake', 'startSleepAudio', 'syncRoutinePaceKeeper', 'pcBridgeStart']
    Object.assign(window, { __bedtimeProbe: probe, CapacitorCustomPlatform: { name: 'android' }, Capacitor: {
      PluginHeaders: [
        { name: 'App', methods: ['getLaunchUrl', 'getInfo', 'removeListener'].map((name) => ({ name, rtype: 'promise' })).concat([{ name: 'addListener', rtype: 'callback' }]) },
        { name: 'AnkerNative', methods: [...bedtime, ...common, ...observableActions, 'removeListener'].map((name) => ({ name, rtype: 'promise' })).concat([{ name: 'addListener', rtype: 'callback' }]) },
        { name: 'CapacitorSQLite', methods: ['checkConnectionsConsistency', 'createConnection', 'open', 'execute', 'executeSet', 'query', 'run'].map((name) => ({ name, rtype: 'promise' })) },
        { name: 'Filesystem', methods: [{ name: 'writeFile', rtype: 'promise' }] },
        { name: 'Share', methods: [{ name: 'share', rtype: 'promise' }] },
      ],
      async nativePromise(plugin: string, method: string, raw: Record<string, unknown> = {}) {
        if (method === 'removeListener') { listeners.delete(String(raw.callbackId)); return {} }
        if (plugin === 'Filesystem' || plugin === 'Share') { probe.calls.push({ method: `${plugin}.${method}`, options: { ...raw } }); return plugin === 'Filesystem' ? { uri: `file:///cache/${String(raw.path)}` } : {} }
        if (plugin === 'App') return method === 'getLaunchUrl' ? (options.diagnostics ? {} : { url: 'de.frnkrm.anker.mobile://now' }) : { id: 'de.frnkrm.anker.mobile', name: 'Anker', version: 'Browserfixture', build: '0' }
        if (plugin === 'AnkerNative') {
          probe.calls.push({ method, options: { ...raw } })
          if (method === 'updateWidget') {
            if (options.diagnostics && probe.effectsCompleted === 1) {
              probe.pendingStartup = true
              await new Promise<void>(resolve => { probe.releaseStartup = () => { probe.pendingStartup = false; resolve() } })
            }
            probe.effectsCompleted++
            return {}
          }
          if (method === 'getDiagnosticJournal') return { version: 1, retentionDays: 7, maxEntries: 800, pendingEvents: 0, droppedEvents: 0, secret: 'PRIVATE_JOURNAL', events: [
            { seq: 1, at: now - 7_200_000, elapsedMs: 100, category: 'bedtime', code: 'scheduled', details: {} },
            { seq: 2, at: now - 1_800_000, elapsedMs: 200, category: 'alarm', code: 'player_started', details: { started: true } },
            { seq: 3, at: now - 900_000, elapsedMs: 300, category: 'bedtime', code: 'foreground_unconfirmed', details: { displayState: 2, interactive: false, foreground: false, reasonCode: 'foreground-unconfirmed', message: 'PRIVATE_ERROR', sessionId: 'PRIVATE_SESSION' }, note: 'PRIVATE_NOTE' },
            { seq: 4, at: now - 300_000, elapsedMs: 400, category: 'bedtime', code: 'stopped', details: {} },
          ] }
          if (method === 'getBedtimePromptState') {
            const value = { ...probe.state, ...(options.diagnostics ? { sessionId: 'PRIVATE_STATUS_SESSION', note: 'PRIVATE_STATUS_NOTE' } : {}) }
            if (probe.holdNextRead) {
              probe.holdNextRead = false; probe.pendingReads++
              return await new Promise<BedtimePromptState>((resolve) => probe.release.push(() => { probe.pendingReads--; resolve(value) }))
            }
            return value
          }
          if (method === 'startBedtimePrompt') {
            if (!probe.state.overlayPermission && raw.quietOnly !== true) throw new Error('overlay-permission-required')
            if (!Number.isInteger(raw.delayMinutes) || Number(raw.delayMinutes) < 0 || Number(raw.delayMinutes) > 60) throw new Error('invalid-delay')
            probe.state = { phase: raw.quietOnly === true ? 'quiet' : raw.delayMinutes === 0 ? 'shown' : 'waiting', sessionId: `fixture-session-${++session}`, dueAt: Date.now() + Number(raw.delayMinutes) * 60_000, overlayPermission: probe.state.overlayPermission, exact: true, ...(raw.quietOnly === true ? { quietDueAt: Date.now() + Number(raw.delayMinutes) * 60_000, quietUntilAt: Date.now() + 7200_000, quietVisible: false, quietReady: false } : {}) }
            changed(); return {}
          }
          if (method === 'stopBedtimePrompt' && (!raw.sessionId || raw.sessionId === probe.state.sessionId)) {
            probe.state = { phase: 'idle', overlayPermission: probe.state.overlayPermission, exact: true, reason: 'stopped' }; changed(); return {}
          }
          if (method === 'ackBedtimePrompt' && raw.sessionId === probe.state.sessionId && probe.state.phase === 'quiet') {
            probe.state = { ...probe.state, quietVisible: false, quietReady: false, quietDueAt: Date.now() + 300_000 }; changed(); return {}
          }
          if (method === 'ackBedtimePrompt' && raw.sessionId === probe.state.sessionId && probe.state.phase === 'shown') {
            probe.state = { phase: 'idle', overlayPermission: probe.state.overlayPermission, exact: true, reason: 'acknowledged' }; changed(); return {}
          }
          if (method === 'openOverlayPermissionSettings' || method === 'stopBedtimePrompt' || method === 'ackBedtimePrompt') return {}
          if (method === 'getAlarmState' || method === 'syncAlarmConfig') return alarm
          if (method === 'getAlarmDiagnostics') return { ...alarm, notificationsEnabled: true, fullScreen: true, sdk: 36, device: 'Browserfixture', alarmVolume: 5, alarmVolumeMax: 7 }
          if (method === 'getSmartWakeState') return { onsetEstimationActive: options.onset === true && options.measurementActive !== false, active: false, phase: 'idle', message: '', targetAt: 0, windowAt: 0, hasMotion: true, microphoneGranted: false }
          if (method === 'drainReminderActions') return { actions: [] }
          if (method === 'getGeofenceState') return { registered: 0, fineGranted: false, backgroundGranted: false, suggestions: [] }
          return {}
        }
        if (plugin === 'CapacitorSQLite') {
          const values = raw.values as (string | number)[] | undefined
          if (method === 'checkConnectionsConsistency') return { result: false }
          if (method === 'query') return { values: records.filter((row) => !values?.length || (row.collection === values[0] && (!values[1] || row.id === values[1]))) }
          if (method === 'run' || method === 'executeSet') {
            const writes = method === 'executeSet' ? (raw.set as { values: (string | number)[] }[]).map((entry) => entry.values) : [values!]
            for (const write of writes) {
              const [collection, id, data, updated_at, deleted, dirty] = write as [string, string, string, number, number, number]
              const row = { collection, id, data, updated_at, deleted, dirty }
              const index = records.findIndex((old) => old.collection === collection && old.id === id)
              if (index < 0) records.push(row); else records[index] = row
            }
            localStorage.setItem('bedtime-sqlite-fixture', JSON.stringify(records))
          }
          return {}
        }
        throw new Error(`Unexpected native method ${plugin}.${method}`)
      },
      nativeCallback(_plugin: string, method: string, options: { eventName: string }, callback: (value: unknown) => void) {
        if (method !== 'addListener') throw new Error(`Unexpected native callback ${method}`)
        const id = String(++listenerId); listeners.set(id, { event: options.eventName, callback }); return id
      },
    } })
  }, { settings, local: emptyLocal(), game: initialGame('2026-11-06'), options, now })
  await page.goto('/')
  if (!options.daytime && !options.strict) await expect(page.getByRole('heading', { name: 'Ab ins Bett', exact: true })).toBeVisible()
  if (options.waiting) await openControls(page)
  if (!options.daytime || options.waiting) await expect.poll(async () => (await probe(page)).calls.filter((call) => call.method === 'getBedtimePromptState').length).toBeGreaterThan(0)
}

async function probe(page: Page) {
  return page.evaluate(() => {
    const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe
    return { state: value.state, calls: value.calls, records: value.records, pendingReads: value.pendingReads, effectsCompleted: value.effectsCompleted, pendingStartup: value.pendingStartup }
  })
}
// startEffects läuft sofort; load.changed löst danach seinen echten, entprellten Abgleich aus.
// updateWidget ist jeweils der letzte await in effects.ts. Auf abgeschlossene Antworten warten.
async function startupEffectsReady(page: Page) {
  await expect.poll(async () => (await probe(page)).effectsCompleted).toBe(2)
}
const starts = async (page: Page) => (await probe(page)).calls.filter((call) => call.method === 'startBedtimePrompt')
const stored = async (page: Page) => (await probe(page)).records.map((row) => ({ collection: row.collection, id: row.id, data: row.data })).sort((a, b) => `${a.collection}:${a.id}`.localeCompare(`${b.collection}:${b.id}`))

async function openControls(page: Page) {
  if (!(await page.getByRole('dialog', { name: 'Heute anpassen', exact: true }).count())) {
    await page.getByRole('button', { name: 'Heute anpassen', exact: true }).click()
    await page.getByRole('dialog').getByText('Abend & Schlaf', { exact: true }).click()
  }
  await expect(page.getByRole('heading', { name: 'Stummer Schlafhinweis', exact: true })).toBeVisible()
}
async function closeControls(page: Page) { await page.keyboard.press('Escape'); await expect(page.getByRole('dialog')).toHaveCount(0) }
const withoutBedRewards = async (page: Page) => (await stored(page)).filter((row) => !['days', 'game'].includes(row.collection))

test('Eigene Aktivierung und Android-Freigabe starten nichts; die kombinierte Betthandlung startet bewusst', async ({ page }) => {
  await nativeBedtime(page)
  expect(await starts(page)).toEqual([])
  await openControls(page)
  await page.getByRole('button', { name: 'Android-Freigabe einrichten', exact: true }).click()
  expect((await probe(page)).calls.filter((call) => call.method === 'openOverlayPermissionSettings')).toHaveLength(1)
  expect(await starts(page)).toEqual([])
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.grant(true))
  await expect(page.getByText('Bereit. „Ich liege im Bett“ startet den Hinweis nach deiner Einschlafzeit.', { exact: true })).toBeVisible()
  expect(await starts(page)).toEqual([])
  const before = await withoutBedRewards(page)
  const xpBefore = JSON.parse((await probe(page)).records.find(row => row.collection === 'game')!.data).xp
  await closeControls(page)
  await page.getByRole('button', { name: 'Ich liege im Bett', exact: true }).click()
  await expect.poll(async () => (await starts(page)).length).toBe(1)
  expect((await starts(page))[0]?.options.delayMinutes).toBe(15)
  const day = (await probe(page)).records.find((row) => row.collection === 'days')
  expect(JSON.parse(day!.data).bedAt).toBe(START)
  expect(JSON.parse((await probe(page)).records.find(row => row.collection === 'game')!.data).xp).toBe(xpBefore + XP.bonusBed)
  await openControls(page)
  await page.getByRole('button', { name: 'Schlafhinweis abbrechen', exact: true }).click()
  await expect(page.getByText('Bereit. „Ich liege im Bett“ startet den Hinweis nach deiner Einschlafzeit.', { exact: true })).toBeVisible()
  expect(await withoutBedRewards(page)).toEqual(before)
})

test('Nur nativer shown-Status zeigt die Info; Bestätigen erhält Navigation und alle gespeicherten Handlungen', async ({ page }) => {
  await nativeBedtime(page, { granted: true })
  await page.getByRole('button', { name: 'Ich liege im Bett', exact: true }).click()
  await openControls(page)
  const before = await stored(page)
  const sessionId = (await probe(page)).state.sessionId
  await page.clock.setFixedTime(new Date(START + 20 * 60_000))
  await page.locator('body').dispatchEvent('visibilitychange', { bubbles: true })
  await expect(page.getByText(TEXT, { exact: true })).toHaveCount(0)
  await page.evaluate(() => { const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe; value.appActive(false); value.phase('shown') })
  await expect(page.getByText(TEXT, { exact: true })).toHaveCount(0)
  expect((await probe(page)).calls.filter((call) => call.method === 'ackBedtimePrompt')).toHaveLength(0)
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.appActive(true))
  await expect(page.getByText(TEXT, { exact: true })).toBeVisible()
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.appActive(false))
  await page.getByRole('button', { name: 'Hinweis beenden', exact: true }).click()
  expect((await probe(page)).calls.filter((call) => call.method === 'ackBedtimePrompt')).toHaveLength(0)
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.appActive(true))
  await page.getByRole('button', { name: 'Hinweis beenden', exact: true }).click()
  await expect(page.getByText(TEXT, { exact: true })).toHaveCount(0)
  expect((await probe(page)).calls.find((call) => call.method === 'ackBedtimePrompt')?.options.sessionId).toBe(sessionId)
  expect(await stored(page)).toEqual(before)
  await closeControls(page)
  await page.getByRole('link', { name: 'Mehr', exact: true }).click()
  await expect(page).toHaveURL(/\/mehr$/)
  await expect(page.getByRole('heading', { name: 'Mehr', exact: true })).toBeVisible()
})

test('Bekannte Sitzung bleibt tagsüber erreichbar; ausgelassener Hinweis startet nach Rückkehr nicht neu', async ({ page }) => {
  await nativeBedtime(page, { granted: true, daytime: true, waiting: true })
  await expect(page.getByRole('button', { name: 'Schlafhinweis abbrechen', exact: true })).toBeVisible()
  expect(await starts(page)).toEqual([])
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.phase('skipped', 'locked'))
  await expect(page.getByText('Das Handy war gesperrt. Dieser Schlafhinweis wurde ausgelassen.', { exact: true })).toBeVisible()
  await page.reload(); await openControls(page)
  await expect(page.getByText('Das Handy war gesperrt. Dieser Schlafhinweis wurde ausgelassen.', { exact: true })).toBeVisible()
  expect(await starts(page)).toEqual([])
  await page.getByRole('button', { name: 'Status schließen', exact: true }).click()
  await expect(page.getByText('Das Handy war gesperrt. Dieser Schlafhinweis wurde ausgelassen.', { exact: true })).toHaveCount(0)
})

test('Späte Statusantwort macht einen abgebrochenen Hinweis nicht wieder aktiv', async ({ page }) => {
  await nativeBedtime(page, { granted: true, waiting: true })
  await page.evaluate(() => { (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.holdNextRead = true })
  await page.locator('body').dispatchEvent('visibilitychange', { bubbles: true })
  await expect.poll(async () => (await probe(page)).pendingReads).toBe(1)
  await page.getByRole('button', { name: 'Schlafhinweis abbrechen', exact: true }).click()
  await expect(page.getByText('Bereit. „Ich liege im Bett“ startet den Hinweis nach deiner Einschlafzeit.', { exact: true })).toBeVisible()
  await page.evaluate(() => { for (const release of (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.release.splice(0)) release() })
  await expect.poll(async () => (await probe(page)).pendingReads).toBe(0)
  await expect(page.getByRole('button', { name: 'Schlafhinweis abbrechen', exact: true })).toHaveCount(0)
  expect((await probe(page)).state.phase).toBe('idle')
})

test('Native Zustandsänderung während eines gehaltenen Reads wird frisch gelesen', async ({ page }) => {
  await nativeBedtime(page, { granted: true, waiting: true })
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.phase('shown'))
  await expect(page.getByText(TEXT, { exact: true })).toBeVisible()
  await page.evaluate(() => { (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.holdNextRead = true })
  await page.locator('body').dispatchEvent('visibilitychange', { bubbles: true })
  await expect.poll(async () => (await probe(page)).pendingReads).toBe(1)
  await page.evaluate(() => { const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe; value.phase('skipped', 'expired'); for (const release of value.release.splice(0)) release() })
  await expect(page.getByText('Der vorgesehene Zeitpunkt ist verstrichen. Dieser Schlafhinweis wird nicht nachgeholt.', { exact: true })).toBeVisible()
  await expect(page.getByText(TEXT, { exact: true })).toHaveCount(0)
  expect((await probe(page)).calls.filter((call) => call.method === 'ackBedtimePrompt')).toHaveLength(0)
})

test('Null Minuten starten nur bewusst; große Schrift und Tastatur halten den Hinweis bedienbar', async ({ page }, testInfo) => {
  await nativeBedtime(page, { granted: true, delay: 0 })
  expect(await starts(page)).toEqual([])
  await page.setViewportSize({ width: 320, height: 740 })
  await page.evaluate(() => document.documentElement.style.fontSize = '160%')
  const button = page.getByRole('button', { name: 'Ich liege im Bett', exact: true })
  await button.focus(); await page.keyboard.press('Enter')
  await expect(page.getByText(TEXT, { exact: true })).toBeVisible()
  expect((await starts(page))[0]?.options.delayMinutes).toBe(0)
  await openControls(page)
  const done = page.getByRole('button', { name: 'Hinweis beenden', exact: true })
  expect((await done.boundingBox())!.height).toBeGreaterThanOrEqual(44)
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1)
  await page.screenshot({ path: testInfo.outputPath('schlafhinweis-320.png'), fullPage: true })
  await done.focus(); await page.keyboard.press('Enter')
  await expect(page.getByText(TEXT, { exact: true })).toHaveCount(0)
})

test('Einschlafdauer60Minuten wird unverändert an den bewussten Bettstart übergeben', async ({ page }) => {
  await nativeBedtime(page, { granted: true, delay: 60 })
  expect(await starts(page)).toEqual([])
  await page.getByRole('button', { name: 'Ich liege im Bett', exact: true }).click()
  await expect.poll(async () => (await starts(page)).length).toBe(1)
  expect((await starts(page))[0]?.options.delayMinutes).toBe(60)
  expect((await probe(page)).state.dueAt).toBe(START + 3_600_000)
})

test('Im Tageskontext ohne Sitzung erscheint kein Schlafhinweis-Start', async ({ page }) => {
  await nativeBedtime(page, { granted: true, daytime: true })
  await expect(page.getByRole('heading', { name: 'Stummer Schlafhinweis', exact: true })).toHaveCount(0)
  expect(await starts(page)).toEqual([])
})

test('Eigene leise Bettwahl startet ohne Overlayfreigabe und fordert keinen App-/Ton-/Messweg an', async ({ page }) => {
  await nativeBedtime(page, { granted: false, overlayEnabled: false, followUps: true })
  expect(await starts(page)).toEqual([])
  await page.getByRole('button', { name: 'Ich liege im Bett', exact: true }).click()
  await expect.poll(async () => (await starts(page)).length).toBe(1)
  expect((await starts(page))[0]?.options).toEqual({ delayMinutes: 15, followUps: true, quietOnly: true })
  const card = page.getByRole('region', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  await expect(card).toContainText('Anker erkennt nicht, ob du schläfst.')
  await expect(card).toContainText('Frühestens wieder ab 23:45')
  const forbidden = new Set(['openOverlayPermissionSettings', 'startSmartWake', 'startSleepAudio', 'playTestTone', 'testAlarm', 'syncRoutinePaceKeeper', 'pcBridgeStart'])
  expect((await probe(page)).calls.filter(call => forbidden.has(call.method))).toEqual([])
})

test('Leise Now-Karte bleibt außerhalb des Bettkontexts erreichbar und verschiebt oder beendet ohne Erledigung und Punkte', async ({ page }) => {
  await nativeBedtime(page, { daytime: true, granted: false, overlayEnabled: false, followUps: true, quiet: true })
  await startupEffectsReady(page)
  const before = await stored(page)
  const card = page.getByRole('region', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  await expect(card).toBeVisible()
  await card.getByRole('button', { name: '5 Min später', exact: true }).click()
  await expect(card).toContainText('Frühestens wieder ab 10:05')
  expect((await probe(page)).state).toMatchObject({ phase: 'quiet', quietVisible: false, quietDueAt: Date.parse('2026-11-06T10:05:00+01:00') })
  expect(await stored(page)).toEqual(before)
  await card.getByRole('button', { name: 'Heute Ruhe', exact: true }).click()
  await expect(card).toHaveCount(0)
  expect(await stored(page)).toEqual(before)
  expect(await starts(page)).toEqual([])
  expect((await probe(page)).calls.filter(call => ['ackBedtimePrompt', 'stopBedtimePrompt'].includes(call.method)).map(call => call.method)).toEqual(['ackBedtimePrompt', 'stopBedtimePrompt'])
})

test('Strenge Nacht zeigt dieselbe leise Karte und lässt Heute Ruhe ohne Bett-/Morgenbuchung zu', async ({ page }) => {
  await nativeBedtime(page, { granted: false, overlayEnabled: false, followUps: true, quiet: true, strict: true })
  await expect(page.getByTestId('guidance-night-page')).toBeVisible()
  await startupEffectsReady(page)
  const before = await stored(page)
  const card = page.getByRole('region', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  await expect(card).toBeVisible()
  await card.getByRole('button', { name: 'Heute Ruhe', exact: true }).click()
  await expect(card).toHaveCount(0)
  expect(await stored(page)).toEqual(before)
  expect(await starts(page)).toEqual([])
})

test('Verspäteter Quiet-Snapshot überschreibt weder die neue Pause noch Ruhe für heute', async ({ page }) => {
  await nativeBedtime(page, { daytime: true, followUps: true, quiet: true })
  const card = page.getByRole('region', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  await expect(card).toBeVisible()
  await page.evaluate(() => { (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.holdNextRead = true; document.dispatchEvent(new Event('visibilitychange')) })
  await expect.poll(async () => (await probe(page)).pendingReads).toBe(1)
  await card.getByRole('button', { name: 'Heute Ruhe', exact: true }).click()
  await expect(card).toHaveCount(0)
  await page.evaluate(() => { for (const release of (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.release.splice(0)) release() })
  await expect(card).toHaveCount(0)
  expect((await probe(page)).state.phase).toBe('idle')
})

test('Inlinehilfe folgt allein nativer Bereitschaft, nicht Notificationerfolg oder einer JS-Uhrgrenze', async ({ page }) => {
  await nativeBedtime(page, { daytime: true, overlayEnabled: false, followUps: true, quiet: true })
  const card = page.getByRole('region', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  await page.evaluate(() => {
    const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe
    Object.assign(value.state, { quietReady: true, quietVisible: false }); value.phase('quiet')
  })
  await expect(card.getByRole('button', { name: '5 Min später', exact: true })).toBeVisible()
  await page.evaluate(() => {
    const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe
    Object.assign(value.state, { quietReady: false, quietVisible: true, quietDueAt: Date.now() - 60_000 }); value.phase('quiet')
  })
  await expect(card.getByRole('button', { name: '5 Min später', exact: true })).toHaveCount(0)
  await expect(card).toContainText('Die leise Abendrunde ruht.')
  await expect(card.getByRole('button', { name: 'Heute Ruhe', exact: true })).toBeVisible()
  expect(await starts(page)).toEqual([])
})

test('Leise Folgekarte und unabhängiger Einstellschalter passen bei 320 Pixeln und großer Schrift', async ({ page }) => {
  await nativeBedtime(page, { daytime: true, followUps: true, overlayEnabled: false, quiet: true })
  await page.setViewportSize({ width: 320, height: 844 }); await page.evaluate(() => { document.documentElement.style.fontSize = '160%' })
  const card = page.getByRole('region', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  await expect(card).toBeVisible()
  const anchor = await page.locator('.now-anchor').boundingBox()
  expect(anchor!.height).toBeLessThan(100)
  const overflows = await card.locator('h2,p,button').evaluateAll(nodes => nodes.filter(n => n.scrollWidth > n.clientWidth + 1).map(n => ({ text: n.textContent, width: n.clientWidth, content: n.scrollWidth })))
  expect(overflows).toEqual([])
  const buttons = await card.getByRole('button').all()
  const first = await buttons[0]!.boundingBox(), second = await buttons[1]!.boundingBox()
  expect(first!.height).toBeGreaterThanOrEqual(44); expect(second!.y).toBeGreaterThanOrEqual(first!.y + first!.height)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
  await page.getByRole('link', { name: 'Mehr', exact: true }).click()
  await page.getByRole('link', { name: /Einstellungen/ }).click()
  await page.getByRole('link', { name: /Schlaf & Anker/ }).click()
  const quiet = page.getByRole('switch', { name: 'Leise Schlafenszeit-Folgehinweise', exact: true })
  const overlay = page.getByRole('switch', { name: 'Stummen Einschlafhinweis beim Zubettgehen starten', exact: true })
  await expect(quiet).toBeChecked(); await expect(overlay).not.toBeChecked()
  await quiet.click(); await expect(quiet).not.toBeChecked(); await expect(overlay).not.toBeChecked()
  await expect(page.getByText(/Keine Schlaferkennung:/)).toBeVisible()
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('Web startet keine native Messung und beschreibt die Grenze nur bei aktivierter Option', async ({ page }) => {
  await page.clock.setFixedTime(new Date(START))
  await page.goto('/start')
  await page.getByRole('button', { name: 'Weiter', exact: true }).click()
  await page.getByRole('button', { name: /Passt, los/ }).click()
  await expect(page).toHaveURL(/\/$/)
  await expect.poll(async () => (await storedRecord<Settings>(page, 'settings', 'main'))?.onboarded).toBe(true)
  const settings = (await storedRecord<Settings>(page, 'settings', 'main'))!
  expect(settings.sleep.bedtimePromptEnabled).toBe(false)
  await expect(page.getByText('Im Browser wird kein Schlafhinweis gestartet.', { exact: true })).toHaveCount(0)
  await seedRecords(page, [{ collection: 'settings', id: 'main', data: { ...settings, sleep: { ...settings.sleep, bedtimePromptEnabled: true } } }])
  await page.reload()
  await expect(page.getByText('Im Browser wird kein Schlafhinweis gestartet.', { exact: true })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Android-Freigabe einrichten', exact: true })).toHaveCount(0)
})

test('Nicht bestätigter Vordergrundwechsel bleibt ehrlich und beendet keine Handlung bei großer Schrift', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await nativeBedtime(page, { granted: true, waiting: true })
  await page.evaluate(() => { document.documentElement.style.fontSize = '160%' })
  const before = await stored(page)
  await page.evaluate(() => {
    const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe
    Object.assign(value.state, { foregroundStatus: 'unconfirmed', foregroundAttempts: 2, displayState: 2,
      screenInteractive: false, overlayAttached: true, wakeup: true, allowWhileIdle: true })
    value.phase('shown')
  })
  await expect(page.getByText(/Android hat den Wechsel zu Anker nicht bestätigt/)).toBeVisible()
  expect((await probe(page)).calls.filter(call => call.method === 'ackBedtimePrompt')).toHaveLength(0)
  expect(await starts(page)).toEqual([])
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1)
  await page.evaluate(() => {
    const value = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe
    value.state.foregroundStatus = 'confirmed'
    value.phase('shown')
  })
  await expect(page.getByText(/Android hat den Wechsel zu Anker nicht bestätigt/)).toHaveCount(0)
  await expect(page.getByText(TEXT, { exact: true })).toBeVisible()
  expect((await probe(page)).calls.filter(call => call.method === 'ackBedtimePrompt')).toHaveLength(0)
  expect(await stored(page)).toEqual(before)
})

test('Native Diagnose teilt nur gewählte Logzeiten und sichere Einstellungen ohne Dienste zu starten', async ({ page }) => {
  await nativeBedtime(page, { granted: true, daytime: true, diagnostics: true })
  await page.goto('/diagnose')
  await expect(page.getByRole('heading', { name: 'Weckerverlauf & Diagnose', exact: true })).toBeVisible()
  const exportButton = page.getByRole('button', { name: 'Ausgewählte Diagnose exportieren', exact: true })
  await expect(exportButton).toBeEnabled()
  await expect(page.getByText('Im Browser gibt es kein Android-Weckerjournal.', { exact: false })).toHaveCount(0)
  await expect.poll(async () => (await probe(page)).pendingStartup).toBe(true)
  const heldStartup = await probe(page)
  expect(heldStartup.effectsCompleted).toBe(1)
  expect(heldStartup.calls.filter(call => call.method === 'updateWidget')).toHaveLength(2)
  await page.evaluate(() => (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe.releaseStartup?.())
  await startupEffectsReady(page)
  const before = await stored(page)
  await page.getByRole('radio', { name: 'Zeitraum wählen', exact: true }).click()
  await page.getByLabel('Von auswählen', { exact: true }).fill('2026-11-06T09:00')
  await page.getByLabel('Bis auswählen', { exact: true }).fill('2026-11-06T09:50')
  await page.getByText('Log- und Einstellungsbereiche auswählen', { exact: true }).click()
  await page.getByRole('checkbox', { name: 'Wecker', exact: true }).uncheck()
  await page.getByRole('checkbox', { name: 'Systemereignisse', exact: true }).uncheck()
  await page.getByRole('checkbox', { name: 'Schlaf- und Abendoptionen', exact: true }).check()
  await expect(page.getByRole('checkbox', { name: 'Stummer Schlafhinweis', exact: true })).toBeChecked()
  await expect(page.getByRole('checkbox', { name: 'Wecker und Aufstehzeiten', exact: true })).not.toBeChecked()
  await expect(page.getByRole('status').filter({ hasText: 'Auswahl:' })).toHaveText('Auswahl: 1 Logeinträge · 1 Einstellungsbereiche.')
  const callsBefore = (await probe(page)).calls.length
  await exportButton.click()
  await expect(page.getByText('Diagnosedatei erstellt. Im Teilen-Menü entscheidest du selbst, wohin sie geht.', { exact: true })).toBeVisible()

  const calls = (await probe(page)).calls.slice(callsBefore)
  expect(calls.map(call => call.method)).toEqual(['getAlarmDiagnostics', 'getBedtimePromptState', 'getDiagnosticJournal', 'Filesystem.writeFile', 'Share.share'])
  const write = calls.find(call => call.method === 'Filesystem.writeFile')!.options
  const share = calls.find(call => call.method === 'Share.share')!.options
  expect(write).toMatchObject({ directory: 'CACHE', path: expect.stringMatching(/^Anker-Diagnose-.*\.json$/) })
  expect(share).toEqual({ title: write.path, files: [`file:///cache/${String(write.path)}`] })
  const json = Buffer.from(String(write.data), 'base64').toString('utf8')
  const report = JSON.parse(json) as DiagnosticExport
  expect(report.app).toMatchObject({ name: 'Anker', platform: 'android' })
  expect(report.manifest.selection).toEqual({ from: Date.parse('2026-11-06T09:00:00+01:00'), to: Date.parse('2026-11-06T09:50:00+01:00'), categories: ['bedtime'], settingsGroups: ['sleep'], includeCurrentStatus: true })
  expect(report.logs).toEqual([{ seq: 3, at: Date.parse('2026-11-06T09:45:00+01:00'), elapsedMs: 300, category: 'bedtime', code: 'foreground_unconfirmed', details: { displayState: 2, interactive: false, foreground: false, reasonCode: 'foreground-unconfirmed' } }])
  expect(Object.keys(report.settings ?? {})).toEqual(['sleep'])
  expect(report.settings!.sleep).toMatchObject({ fallAsleepMin: 15, bedtimePromptEnabled: true })
  expect(Object.keys(report.runtime ?? {}).sort()).toEqual(['bedtime', 'device'])
  expect(report.runtime?.bedtime).toEqual({ phase: 'idle', overlayPermission: true, exact: true })
  expect(json).not.toContain('PRIVATE_')
  expect(await starts(page)).toEqual([])
  expect(await stored(page)).toEqual(before)
})

test('Schnelldiagnose nimmt sieben Tage und gibt nur einen lokalen Anhang an Teilen', async ({ page }) => {
  await nativeBedtime(page, { granted: true, daytime: true, diagnostics: true })
  await page.goto('/mehr')
  await page.getByRole('link', { name: 'Diagnose teilen', exact: true }).click()
  await page.getByRole('button', { name: 'App-Verlauf einschalten' }).click()
  await expect(page.getByRole('button', { name: 'Diagnose der letzten 7 Tage teilen' })).toBeEnabled()
  await page.evaluate(() => {
    window.dispatchEvent(new ErrorEvent('error', { message: 'PRIVATE_JS_MESSAGE', filename: 'https://local/PRIVATE_URL',
      error: new Error('PRIVATE_STACK') }))
  })
  const before = (await probe(page)).calls.length
  await page.getByRole('button', { name: 'Diagnose der letzten 7 Tage teilen' }).click()
  await expect(page.getByText('Diagnosedatei erstellt. Im Teilen-Menü entscheidest du selbst, wohin sie geht.')).toBeVisible()
  const calls = (await probe(page)).calls.slice(before)
  const write = calls.find(call => call.method === 'Filesystem.writeFile')!.options
  expect(calls.find(call => call.method === 'Share.share')?.options.files).toEqual([`file:///cache/${String(write.path)}`])
  const json = Buffer.from(String(write.data), 'base64').toString('utf8')
  const report = JSON.parse(json) as DiagnosticExport
  expect(report.manifest.selection.to - report.manifest.selection.from).toBe(7 * 86_400_000)
  expect(report.logs.some(event => event.category === 'bedtime')).toBe(true)
  expect(report.manifest.selection.categories).not.toContain('measurement')
  expect(report.manifest.selection.categories).not.toContain('pc')
  expect(report.appJournal).toMatchObject({ status: 'recording', events: expect.arrayContaining([
    expect.objectContaining({ code: 'enabled', area: 'app' }),
    expect.objectContaining({ code: 'js_error', area: 'diagnostics' }),
  ]) })
  expect(report).not.toHaveProperty('settings')
  expect(json).not.toContain('PRIVATE_')
  await page.getByRole('button', { name: 'Aufzeichnung stoppen und App-Verlauf löschen' }).click()
  await expect(page.getByRole('button', { name: 'App-Verlauf einschalten' })).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('anker.diagnostics.app.v1'))).toBeNull()
})

for (const measurementActive of [true, false]) test(`Einschlaffrage benötigt echte native Messung: ${measurementActive}`, async ({ page }) => {
  await nativeBedtime(page, { onset: true, measurementActive })
  await page.evaluate(() => {
    const p = (window as unknown as { __bedtimeProbe: BedtimeProbe }).__bedtimeProbe
    p.state.sessionId = 'sleep-question-test'
    p.phase('shown')
  })
  const question = page.getByRole('dialog', { name: 'Schläfst du schon?', exact: true })
  if (!measurementActive) {
    await expect(question).toHaveCount(0)
    await expect.poll(async () => (await probe(page)).calls.filter(c => c.method === 'getSmartWakeState').length).toBeGreaterThan(0)
    expect((await probe(page)).calls.some(c => c.method === 'reportSleepPromptVisibility' && c.options.visible)).toBe(false)
    return
  }
  await expect(question).toBeVisible()
  await expect(question).toContainText('unsichere Einschlafschätzung')
  await expect.poll(async () => (await probe(page)).calls.some(c => c.method === 'reportSleepPromptVisibility' && c.options.sessionId === 'sleep-question-test' && c.options.visible === true)).toBe(true)
  await question.getByRole('button', { name: 'Ich bin noch wach', exact: true }).click()
  await expect(question).toHaveCount(0)
  const p = await probe(page)
  expect(p.calls.some(c => c.method === 'ackBedtimePrompt' && c.options.sessionId === 'sleep-question-test')).toBe(true)
  expect(p.calls.some(c => c.method === 'reportSleepPromptVisibility' && c.options.visible === false)).toBe(true)
  const diary = p.records.find(r => r.collection === 'meta' && r.id === 'local')
  expect((JSON.parse(diary!.data) as { sleepDiary: object }).sleepDiary).toEqual({})
})
