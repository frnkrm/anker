import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defaultDiagnosticSelection, makeDiagnosticExport } from '../core/diagnostics'
import { APP_JOURNAL_LIMIT, diagnosticArea } from '../core/diagnostics/appJournal'
import { observeAppOperation, readAppDiagnosticJournal, recordAppDiagnostic, setAppDiagnosticsEnabled } from './appJournal'

const NOW = Date.parse('2026-12-08T10:00:00Z')
const KEY = 'anker.diagnostics.app.v1'
let data: Map<string, string>
beforeEach(() => {
  data = new Map()
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
    removeItem: (key: string) => data.delete(key),
  })
  vi.useFakeTimers(); vi.setSystemTime(NOW)
  setAppDiagnosticsEnabled(false)
})
afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals() })

describe('Freiwilliger App-Verlauf', () => {
  it('beginnt ausgeschaltet, nimmt nur feste Werte an und löscht beim Ausschalten', () => {
    expect(recordAppDiagnostic('screen', 'work')).toBe(false)
    expect(data.size).toBe(0)
    expect(setAppDiagnosticsEnabled(true)).toBe(true)
    const area = diagnosticArea('/aufgabe/PRIVATE_ID/PRIVATE_TASK')
    expect(area).toBe('task')
    expect(recordAppDiagnostic('screen', area)).toBe(true)
    expect(recordAppDiagnostic('js_error', 'PRIVATE_TOKEN')).toBe(false)
    expect(readAppDiagnosticJournal()?.events).toEqual([
      { at: NOW, code: 'enabled', area: 'app' }, { at: NOW, code: 'screen', area: 'task' },
    ])
    expect(data.get(KEY)).not.toContain('PRIVATE')
    expect(setAppDiagnosticsEnabled(false)).toBe(true)
    expect(data.has(KEY)).toBe(false)
    expect(recordAppDiagnostic('screen', 'work')).toBe(false)
  })

  it('begrenzt Größe und Dauer und drosselt identische Fehler in Schleifen', () => {
    setAppDiagnosticsEnabled(true)
    for (let i = 0; i < 10; i++) recordAppDiagnostic('js_error', 'task')
    expect(readAppDiagnosticJournal()?.events.filter(row => row.code === 'js_error')).toHaveLength(1)
    for (let i = 0; i < APP_JOURNAL_LIMIT + 10; i++) recordAppDiagnostic('saved', 'work-start')
    expect(readAppDiagnosticJournal()).toMatchObject({ overflow: 12 })
    expect(readAppDiagnosticJournal()?.events).toHaveLength(APP_JOURNAL_LIMIT)
    vi.setSystemTime(NOW + 7 * 86_400_000 + 1)
    expect(readAppDiagnosticJournal()?.events).toEqual([])
    expect(JSON.parse(data.get(KEY)!).events).toEqual([])
  })

  it('reicht Ergebnisse und Originalfehler weiter, speichert aber keine Fehlertexte', async () => {
    setAppDiagnosticsEnabled(true)
    const fail = new Error('PRIVATE_CALENDAR_TITLE')
    await expect(observeAppOperation('device-calendar', async () => { throw fail }, () => 'ok')).rejects.toBe(fail)
    await expect(observeAppOperation('google-calendar', async () => false, () => 'incomplete')).resolves.toBe(false)
    expect(readAppDiagnosticJournal()?.events.slice(-2)).toEqual([
      { at: NOW, code: 'failed', area: 'device-calendar' }, { at: NOW, code: 'incomplete', area: 'google-calendar' },
    ])
    expect(data.get(KEY)).not.toContain('PRIVATE')
  })

  it('setzt bei Speicherfehlern keine Aktivierung voraus und blockiert die App nicht', async () => {
    setAppDiagnosticsEnabled(true)
    vi.stubGlobal('localStorage', { ...localStorage, setItem: () => { throw new Error('QUOTA') } })
    await expect(observeAppOperation('sync', async () => 1, () => 'ok')).resolves.toBe(1)
    expect(readAppDiagnosticJournal()?.storageFailed).toBe(true)
  })

  it('prüft Logfelder beim Export erneut und bleibt unabhängig vom nativen Journal', () => {
    const input = {
      app: { version: '1.0.0', platform: 'android' as const },
      appJournal: { enabled: true, overflow: 2, storageFailed: true, events: [
        { at: NOW - 1, area: 'task', code: 'screen', href: 'PRIVATE_URL' },
        { at: NOW - 2, area: 'PRIVATE_ID', code: 'screen' },
        { at: NOW - 3, area: 'task', code: 'PRIVATE_EVENT' },
        { at: NOW - 90_000_000, area: 'task', code: 'screen' },
      ] },
    }
    const choice = defaultDiagnosticSelection(NOW)
    const result = makeDiagnosticExport(input, { ...choice, categories: ['app'] }, NOW)
    expect(result.logs).toEqual([])
    expect(result.manifest.journal.availability).toBe('not-requested')
    expect(result.appJournal).toEqual({
      status: 'recording', storageFailed: true, overflow: 2,
      events: [{ at: NOW - 1, area: 'task', code: 'screen' }],
    })
    expect(makeDiagnosticExport(input, choice, NOW)).not.toHaveProperty('appJournal')
    expect(JSON.stringify(result)).not.toContain('PRIVATE')
  })
})
