/**
 * AnnouncementList
 * Purpose: List announcements sorted by pinned and createdAt; hide expired ones.
 */
import { useMemo, useState } from 'react'
import { ChevronDown, Pin } from 'lucide-react'
import { useDataStore } from '../store/dataStore'
import type { AnnouncementItem } from '../types'

function isActive(a: AnnouncementItem) {
  if (!a.expiresAt) return true
  return new Date(a.expiresAt).getTime() > Date.now()
}

export default function AnnouncementList() {
  const { data } = useDataStore()
  const [openId, setOpenId] = useState<string | null>(null)
  const items = useMemo(() => {
    return data.announcements
      .filter(isActive)
      .sort((a, b) => {
        if (a.pinned && !b.pinned) return -1
        if (!a.pinned && b.pinned) return 1
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      })
  }, [data.announcements])

  if (!items.length) return null

  return (
    <section className="mx-auto w-full container-max px-4 mt-10" aria-labelledby="announce-title">
      <div className="flex items-center justify-between mb-3">
        <h2 id="announce-title" className="text-xl font-bold text-[var(--evergreen)]">最新公告</h2>
        <span className="badge-accent">公告</span>
      </div>
      <div className="grid gap-3">
        {items.map((a) => {
          const open = openId === a.id
          return (
            <div key={a.id} className="card p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2">
                  {a.pinned && (
                    <span title="置頂" className="text-[var(--accent-brown)] mt-0.5"><Pin size={16} /></span>
                  )}
                  <div>
                    <h3 className="font-semibold">{a.title}</h3>
                    <p className="text-xs text-[var(--gray-600)]">
                      {a.expiresAt ? `到期：${new Date(a.expiresAt).toLocaleDateString()}` : `張貼：${new Date(a.createdAt).toLocaleDateString()}`}
                    </p>
                  </div>
                </div>
                <button
                  className="btn-base btn-outline flex items-center gap-1 px-3 py-1 min-h-0"
                  aria-expanded={open}
                  onClick={() => setOpenId(open ? null : a.id)}
                >
                  <span className="text-sm">{open ? '收合' : '展開'}</span>
                  <ChevronDown size={16} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
              </div>
              {open && (
                <div className="mt-3 text-sm leading-7">
                  {a.content}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}