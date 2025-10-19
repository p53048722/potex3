/**
 * GistConfig
 * Purpose: UI panel for configuring GitHub Gist sync (gistId, token, filename).
 * Behavior:
 * - Reads existing config from localStorage (supports 'gistConfig' JSON and legacy keys).
 * - Saves config to 'gistConfig' and also mirrors to legacy keys ('GIST_ID', 'GIST_TOKEN') for compatibility.
 * - Provides connection test via checkGistStatus.
 * - Provides clear action to remove related keys.
 * Security note: Token is stored in localStorage on this device only.
 */

import { useEffect, useMemo, useState } from 'react'
import { checkGistStatus } from '../lib/gistSync'

/** UI state for gist config form */
interface GistFormState {
  gistId: string
  token: string
  filename: string
}

/** read a localStorage key safely */
function readLs(key: string): string {
  try {
    return localStorage.getItem(key) || ''
  } catch {
    return ''
  }
}

/** write a localStorage key safely */
function writeLs(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // ignore
  }
}

/** remove a localStorage key safely */
function removeLs(key: string) {
  try {
    localStorage.removeItem(key)
  } catch {
    // ignore
  }
}

/** load initial config from 'gistConfig' JSON or legacy scattered keys */
function loadInitial(): GistFormState {
  // Preferred JSON object
  try {
    const raw = readLs('gistConfig')
    if (raw) {
      const obj = JSON.parse(raw || '{}') as any
      return {
        gistId: obj.gistId || obj.id || obj.GIST_ID || obj.gist_id || '',
        token: obj.token || obj.accessToken || obj.GIST_TOKEN || '',
        filename: obj.filename || 'clinic-data.json',
      }
    }
  } catch {
    // ignore malformed JSON
  }
  // Legacy keys
  const gistId = readLs('GIST_ID') || readLs('gistId') || readLs('gist.id')
  const token = readLs('GIST_TOKEN') || readLs('gistToken') || readLs('gist.token')
  return {
    gistId,
    token,
    filename: 'clinic-data.json',
  }
}

/**
 * Save config to localStorage in both modern and legacy formats.
 */
function persistConfig(cfg: GistFormState) {
  // modern single JSON
  writeLs('gistConfig', JSON.stringify({
    gistId: cfg.gistId.trim(),
    token: cfg.token.trim() || undefined,
    filename: cfg.filename.trim() || undefined,
  }))
  // legacy convenience keys
  writeLs('GIST_ID', cfg.gistId.trim())
  if (cfg.token.trim()) writeLs('GIST_TOKEN', cfg.token.trim())
}

/**
 * Clear config from localStorage (modern + legacy keys).
 */
function clearConfig() {
  const keys = [
    'gistConfig',
    'GIST_ID', 'gistId', 'gist.id',
    'GIST_TOKEN', 'gistToken', 'gist.token',
  ]
  keys.forEach(removeLs)
}

/**
 * GistConfig component
 * Description: Provide inputs and actions for configuring cloud sync.
 */
export default function GistConfig() {
  const [form, setForm] = useState<GistFormState>(() => loadInitial())
  const [status, setStatus] = useState<{ type: 'idle' | 'loading' | 'success' | 'error'; msg: string }>({
    type: 'idle',
    msg: '',
  })

  // Whether fields look valid
  const valid = useMemo(() => form.gistId.trim().length > 0, [form.gistId])

  /** handleSave - persist to localStorage */
  function handleSave(e?: React.FormEvent) {
    if (e) e.preventDefault()
    persistConfig(form)
    setStatus({ type: 'success', msg: '設定已儲存（僅此裝置）' })
    // clear message later
    window.setTimeout(() => setStatus((s) => (s.type === 'success' ? { type: 'idle', msg: '' } : s)), 2000)
  }

  /** handleTest - save then test connectivity using gistSync helpers */
  async function handleTest() {
    if (!valid) {
      setStatus({ type: 'error', msg: '請先填寫 Gist ID' })
      return
    }
    // ensure latest form is what gistSync will read
    persistConfig(form)
    setStatus({ type: 'loading', msg: '正在連線測試...' })
    const res = await checkGistStatus()
    if (res.success) {
      setStatus({ type: 'success', msg: res.message || '已連線' })
    } else {
      setStatus({ type: 'error', msg: res.message || '連線失敗' })
    }
  }

  /** handleClear - remove keys and reset form */
  function handleClear() {
    clearConfig()
    setForm({ gistId: '', token: '', filename: 'clinic-data.json' })
    setStatus({ type: 'success', msg: '已清除設定' })
    window.setTimeout(() => setStatus({ type: 'idle', msg: '' }), 1500)
  }

  return (
    <form onSubmit={handleSave} className="grid gap-3">
      {/* Status banner */}
      {status.type !== 'idle' && (
        <div
          className={`px-3 py-2 rounded text-sm ${
            status.type === 'loading'
              ? 'bg-blue-50 text-blue-800 border border-blue-200'
              : status.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {status.msg}
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-3">
        <div className="grid gap-1">
          <label className="text-sm text-[var(--gray-700)]">Gist ID</label>
          <input
            className="w-full border border-[var(--border)] rounded-md p-2"
            placeholder="例如：a1b2c3d4e5f6..."
            value={form.gistId}
            onChange={(e) => setForm((f) => ({ ...f, gistId: e.target.value }))}
            aria-label="Gist ID"
          />
        </div>
        <div className="grid gap-1">
          <label className="text-sm text-[var(--gray-700)]">GitHub Token（需 gist 權限，可空用於公開 Gist 讀取）</label>
          <input
            className="w-full border border-[var(--border)] rounded-md p-2"
            placeholder="ghp_***（建議只給 gist scope）"
            value={form.token}
            onChange={(e) => setForm((f) => ({ ...f, token: e.target.value }))}
            aria-label="GitHub Token"
            type="password"
          />
        </div>
        <div className="grid gap-1 md:col-span-2">
          <label className="text-sm text-[var(--gray-700)]">檔名（可空，預設 clinic-data.json）</label>
          <input
            className="w-full border border-[var(--border)] rounded-md p-2"
            placeholder="clinic-data.json"
            value={form.filename}
            onChange={(e) => setForm((f) => ({ ...f, filename: e.target.value }))}
            aria-label="檔名"
          />
          <p className="text-xs text-[var(--gray-600)]">
            安全性提醒：Token 只儲存在本機瀏覽器的 localStorage。若使用私人 Gist，必須提供 Token 才能讀寫。
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button type="submit" className="btn-base btn-primary">儲存設定</button>
        <button type="button" onClick={handleTest} className="btn-base btn-outline">測試連線</button>
        <button type="button" onClick={handleClear} className="btn-base btn-outline">清除設定</button>
      </div>
    </form>
  )
}
