/**
 * GitHub Gist sync helpers
 * Purpose: Provide cloud data sync via GitHub Gist for read/write and status checks.
 * Storage keys supported (for compatibility):
 * - 'gistConfig' JSON string: { gistId: string, token?: string, filename?: string }
 * - 'GIST_ID', 'gistId', 'gist.id' (any one)
 * - 'GIST_TOKEN', 'gistToken', 'gist.token' (optional for read, required for write to private gists)
 *
 * Enhancement:
 * - Fallback to a public, read-only config from ./publicConfig when localStorage is empty,
 *   so general visitors can auto-load latest data without manual setup.
 */

import { PUBLIC_GIST } from './publicConfig'

export interface GistConfig {
  /** Gist ID to sync with */
  gistId: string
  /** GitHub token with 'gist' scope for write and private gists */
  token?: string
  /** Target filename in the gist. Defaults to 'clinic-data.json' */
  filename?: string
}

/** Default filename used in the gist when unspecified */
const DEFAULT_FILENAME = 'clinic-data.json'

/**
 * readLocalStorage
 * Purpose: Safe localStorage access with try/catch in case of privacy modes.
 */
function readLocalStorage(key: string): string | null {
  try {
    return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null
  } catch {
    return null
  }
}

/**
 * resolvePublicConfig
 * Purpose: Return public read-only gist config from code if gistId is present.
 * Notes: This is used for visitors. Never includes token; only supports public gists for read.
 */
function resolvePublicConfig(): GistConfig | null {
  const id = (PUBLIC_GIST?.gistId || '').trim()
  if (!id) return null
  const filename = (PUBLIC_GIST?.filename || undefined) as string | undefined
  return { gistId: id, filename }
}

/**
 * resolveConfig
 * Purpose: Read gist config from localStorage keys, else fallback to public config.
 * Priority:
 * 1) 'gistConfig' JSON object (preferred)
 * 2) Scattered keys: 'GIST_ID'|'gistId'|'gist.id' (+ optional token)
 * 3) Public read-only config from PUBLIC_GIST (no token)
 */
function resolveConfig(): GistConfig | null {
  // Preferred: single JSON object
  const raw = readLocalStorage('gistConfig')
  if (raw) {
    try {
      const obj = JSON.parse(raw || '{}') as Record<string, any>
      const gistId: string | undefined =
        obj.gistId || obj.id || obj.GIST_ID || obj.gist_id
      const token: string | undefined =
        obj.token || obj.accessToken || obj.GIST_TOKEN
      const filename: string | undefined = obj.filename
      if (gistId) {
        return { gistId, token, filename }
      }
    } catch {
      // ignore malformed JSON and continue fallbacks
    }
  }

  // Fallback scattered keys
  const idCandidates = ['GIST_ID', 'gistId', 'gist.id']
  const tokenCandidates = ['GIST_TOKEN', 'gistToken', 'gist.token']
  let gistId: string | null = null
  let token: string | null = null

  for (const k of idCandidates) {
    const v = readLocalStorage(k)
    if (v) {
      gistId = v
      break
    }
  }
  for (const k of tokenCandidates) {
    const v = readLocalStorage(k)
    if (v) {
      token = v
      break
    }
  }
  if (gistId) {
    return { gistId, token: token || undefined, filename: undefined }
  }

  // Public fallback (read-only)
  const pub = resolvePublicConfig()
  if (pub) return pub

  return null
}

/**
 * getHeaders
 * Purpose: Compose fetch headers with optional auth.
 */
function getHeaders(token?: string): HeadersInit {
  const headers: HeadersInit = {
    Accept: 'application/vnd.github+json',
  }
  if (token) {
    ;(headers as Record<string, string>)['Authorization'] = `Bearer ${token}`
  }
  return headers
}

/**
 * pickTargetFile
 * Purpose: Determine which file in the gist contains our data.
 */
function pickTargetFile(
  files: Record<string, any>,
  preferName?: string
): { name: string; meta: any } | null {
  if (!files) return null
  // 1) Exact preferred name
  if (preferName && files[preferName]) return { name: preferName, meta: files[preferName] }
  // 2) Default filename
  if (files[DEFAULT_FILENAME]) return { name: DEFAULT_FILENAME, meta: files[DEFAULT_FILENAME] }
  // 3) Any .json file
  const jsonEntry = Object.entries(files).find(([n]) => n.toLowerCase().endsWith('.json'))
  if (jsonEntry) return { name: jsonEntry[0], meta: jsonEntry[1] }
  // 4) First file
  const first = Object.entries(files)[0]
  if (first) return { name: first[0], meta: first[1] }
  return null
}

/**
 * checkGistConfig
 * Purpose: Indicate whether gist config exists (local or public).
 */
export function checkGistConfig(): boolean {
  const cfg = resolveConfig()
  return !!(cfg && cfg.gistId)
}

/**
 * checkGistStatus
 * Purpose: Fetch gist metadata to verify connectivity and show last update info.
 * Behavior: Works with public gist without token; for private gist you need token in localStorage.
 */
export async function checkGistStatus(): Promise<{ success: boolean; message: string; data?: any }> {
  const cfg = resolveConfig()
  if (!cfg?.gistId) {
    return { success: false, message: '未配置 Gist ID' }
  }
  const res = await fetch(`https://api.github.com/gists/${cfg.gistId}`, {
    method: 'GET',
    headers: getHeaders(cfg.token),
  })

  if (!res.ok) {
    return { success: false, message: `版本检查失败: HTTP ${res.status}`, data: await safeJson(res) }
  }
  const json = await res.json()
  const updated = json.updated_at || json.created_at || ''
  return {
    success: true,
    message: updated ? `遠端更新時間：${new Date(updated).toLocaleString()}` : '已連線',
    data: { id: json.id, updatedAt: updated, files: Object.keys(json.files || {}) },
  }
}

/**
 * loadFromGist
 * Purpose: Download and parse the clinic data JSON from gist.
 * Notes: For public gists, token is not required.
 */
export async function loadFromGist(): Promise<{ success: boolean; message: string; data?: any }> {
  const cfg = resolveConfig()
  if (!cfg?.gistId) {
    return { success: false, message: '未配置 Gist ID' }
  }

  const res = await fetch(`https://api.github.com/gists/${cfg.gistId}`, {
    method: 'GET',
    headers: getHeaders(cfg.token),
  })
  if (!res.ok) {
    return { success: false, message: `讀取失敗: HTTP ${res.status}`, data: await safeJson(res) }
  }

  const gist = await res.json()
  const entry = pickTargetFile(gist.files, cfg.filename)
  if (!entry) {
    return { success: false, message: 'Gist 中未找到任何文件' }
  }

  // GitHub API may omit 'content' for big files; use raw_url as fallback
  let text: string | undefined = entry.meta?.content
  if (!text && entry.meta?.raw_url) {
    const raw = await fetch(entry.meta.raw_url, { headers: getHeaders(cfg.token) })
    if (!raw.ok) {
      return { success: false, message: `讀取內容失敗: HTTP ${raw.status}` }
    }
    text = await raw.text()
  }

  if (!text) {
    return { success: false, message: '文件內容為空' }
  }

  try {
    const data = JSON.parse(text)
    return { success: true, message: '載入成功', data }
  } catch {
    return { success: false, message: 'JSON 解析失敗' }
  }
}

/**
 * saveToGist
 * Purpose: Upload current clinic data JSON to gist at target filename.
 * Requirement: Token with gist scope must be available in localStorage.
 */
export async function saveToGist(data: any): Promise<{ success: boolean; message: string }> {
  const cfg = resolveConfig()
  if (!cfg?.gistId) {
    return { success: false, message: '未配置 Gist ID' }
  }
  if (!cfg.token) {
    return { success: false, message: '未配置 GitHub Token（需具 gist 權限）' }
  }

  const filename = cfg.filename || DEFAULT_FILENAME
  const body = {
    files: {
      [filename]: {
        content: JSON.stringify(data, null, 2),
      },
    },
  }

  const res = await fetch(`https://api.github.com/gists/${cfg.gistId}`, {
    method: 'PATCH',
    headers: {
      ...getHeaders(cfg.token),
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  if (!res.ok) {
    return { success: false, message: `上傳失敗: HTTP ${res.status}` }
  }
  return { success: true, message: '已同步到雲端' }
}

/**
 * safeJson
 * Purpose: Attempt to parse error payload; on failure return plain text.
 */
async function safeJson(res: Response): Promise<any> {
  try {
    return await res.json()
  } catch {
    try {
      return await res.text()
    } catch {
      return null
    }
  }
}
