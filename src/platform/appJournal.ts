import { APP_JOURNAL_LIMIT, appDiagnosticEvent, diagnosticArea, projectAppJournal, type AppEventCode, type AppJournal } from '../core/diagnostics/appJournal'

const KEY = 'anker.diagnostics.app.v1'
let readOrWriteFailed = false

function read(now: number): AppJournal {
  const raw = localStorage.getItem(KEY)
  const journal = projectAppJournal(raw ? JSON.parse(raw) as unknown : undefined, now)
  if (raw && JSON.stringify(journal) !== raw) localStorage.setItem(KEY, JSON.stringify(journal))
  return journal
}

export function readAppDiagnosticJournal(now = Date.now()): (AppJournal & { storageFailed: boolean }) | undefined {
  try { return { ...read(now), storageFailed: readOrWriteFailed } }
  catch { readOrWriteFailed = true; return undefined }
}

export function setAppDiagnosticsEnabled(enabled: boolean): boolean {
  try {
    if (enabled) {
      const now = Date.now()
      if (!read(now).enabled) localStorage.setItem(KEY, JSON.stringify({
        enabled: true, events: [appDiagnosticEvent(now, 'enabled', 'app')], overflow: 0,
      }))
    } else localStorage.removeItem(KEY)
    readOrWriteFailed = false
    return true
  } catch { readOrWriteFailed = true; return false }
}

export function recordAppDiagnostic(code: AppEventCode, area: string): boolean {
  try {
    if (typeof localStorage === 'undefined') return false
    const now = Date.now()
    const event = appDiagnosticEvent(now, code, area)
    if (!event) return false
    const journal = read(now)
    if (!journal.enabled) return false
    // Repeated background jobs or an error loop must not immediately crowd out other evidence.
    const cooldown = code === 'screen' ? 1000 : ['js_error', 'unhandled_rejection', 'react_error', 'failed', 'operation_failed'].includes(code) ? 60_000 : 0
    const previous = cooldown ? journal.events.findLast(row => row.code === code && row.area === area) : undefined
    if (previous && now >= previous.at && now - previous.at < cooldown) return true
    if (journal.events.length >= APP_JOURNAL_LIMIT) {
      journal.events.shift()
      journal.overflow = Math.min(Number.MAX_SAFE_INTEGER, journal.overflow + 1)
    }
    journal.events.push(event)
    localStorage.setItem(KEY, JSON.stringify(journal))
    return true
  } catch { readOrWriteFailed = true; return false }
}

export function markAppDiagnostic(): boolean {
  return recordAppDiagnostic('marked', diagnosticArea(window.location.pathname))
}

export function startAppDiagnostics(): void {
  recordAppDiagnostic('opened', 'app')
  window.addEventListener('error', () => recordAppDiagnostic('js_error', diagnosticArea(window.location.pathname)))
  window.addEventListener('unhandledrejection', () => recordAppDiagnostic('unhandled_rejection', diagnosticArea(window.location.pathname)))
  document.addEventListener('visibilitychange', () => recordAppDiagnostic(document.visibilityState === 'visible' ? 'foreground' : 'background', 'app'))
}

/** Delegates without logging any provider response or changing failure propagation. */
export async function observeAppOperation<T>(area: string, operation: () => Promise<T>,
  classify: (value: T) => 'ok' | 'failed' | 'incomplete'): Promise<T> {
  try {
    const result = await operation()
    recordAppDiagnostic(classify(result), area)
    return result
  } catch (error) {
    recordAppDiagnostic('failed', area)
    throw error
  }
}
