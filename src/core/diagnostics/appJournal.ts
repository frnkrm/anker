/** App-only breadcrumbs. Never accept event messages, stacks, URLs or domain objects. */
export const APP_JOURNAL_DAYS = 7
export const APP_JOURNAL_LIMIT = 400
const MAX_AGE = APP_JOURNAL_DAYS * 86_400_000

const routeAreas: Readonly<Record<string, string>> = {
  '': 'now', start: 'onboarding', fokus: 'focus', aufgabe: 'task', tag: 'day', arbeit: 'work',
  arbeitszeit: 'work', inbox: 'inbox', gedanke: 'inbox', wiedereinstieg: 'focus', 'fokus-start': 'focus',
  mehr: 'more', anker: 'nfc', abend: 'evening', rhythmus: 'rhythm', schlaf: 'alarm',
  wecker: 'alarm', einstellungen: 'settings', wege: 'places', orte: 'places', spiel: 'game',
  rueckblick: 'review', diagnose: 'diagnostics', geraetetest: 'device-tests', verbindungen: 'connections',
}
const areas = new Set([...Object.values(routeAreas), 'other'])
export const diagnosticArea = (pathname: string): string => {
  const section = pathname.split('/', 2)[1] ?? ''
  return Object.hasOwn(routeAreas, section) ? routeAreas[section]! : 'other'
}

const codes = {
  enabled: ['app'], opened: ['app'], foreground: ['app'], background: ['app'], screen: [...areas],
  js_error: [...areas], unhandled_rejection: [...areas], react_error: [...areas], marked: [...areas],
  load_ok: ['storage'], load_failed: ['storage'], operation_failed: ['storage'],
  saved: ['work-start', 'work-stop', 'break-start', 'break-end', 'work-edit'],
  unchanged: ['work-start', 'work-stop', 'break-start', 'break-end', 'work-edit'],
  save_failed: ['work-start', 'work-stop', 'break-start', 'break-end', 'work-edit'],
  ok: ['device-calendar', 'google-calendar', 'calendar-write', 'sync'],
  failed: ['device-calendar', 'google-calendar', 'calendar-write', 'sync', 'alarm', 'reminder-setup', 'reminder-action', 'reminder-schedule', 'pc', 'widget'],
  incomplete: ['device-calendar', 'google-calendar', 'calendar-write', 'sync'],
} as const

export type AppEventCode = keyof typeof codes
export interface AppDiagnosticEvent { at: number; code: AppEventCode; area: string }
export interface AppJournal { enabled: boolean; events: AppDiagnosticEvent[]; overflow: number }
const object = (value: unknown): value is Record<string, unknown> => value !== null && typeof value === 'object' && !Array.isArray(value)

export function appDiagnosticEvent(at: unknown, code: unknown, area: unknown): AppDiagnosticEvent | undefined {
  if (typeof at !== 'number' || !Number.isSafeInteger(at) || at < 0 || at > 8_640_000_000_000_000
    || typeof code !== 'string' || !Object.hasOwn(codes, code) || typeof area !== 'string') return undefined
  const allowed: readonly string[] = codes[code as AppEventCode]
  return allowed.includes(area) ? { at, code: code as AppEventCode, area } : undefined
}

export function projectAppJournal(raw: unknown, now: number): AppJournal {
  const result: AppJournal = { enabled: false, events: [], overflow: 0 }
  if (!object(raw) || raw.enabled !== true) return result
  result.enabled = true
  if (typeof raw.overflow === 'number' && Number.isSafeInteger(raw.overflow) && raw.overflow > 0) result.overflow = raw.overflow
  if (!Array.isArray(raw.events)) return result
  result.events = raw.events.slice(-APP_JOURNAL_LIMIT).flatMap(row => {
    const event = object(row) ? appDiagnosticEvent(row.at, row.code, row.area) : undefined
    return event && event.at >= now - MAX_AGE ? [event] : []
  })
  return result
}
