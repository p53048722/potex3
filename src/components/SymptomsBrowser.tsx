/**
 * SymptomsBrowser component
 * Purpose: Live search and tag filtering for symptoms; shows friendly empty state.
 */
import { useMemo, useState } from 'react'
import { useDataStore } from '../store/dataStore'
import { Search } from 'lucide-react'

export default function SymptomsBrowser() {
  const { data } = useDataStore()
  const [q, setQ] = useState('')
  const [selected, setSelected] = useState<string[]>([])

  const allTags = useMemo(() => {
    const set = new Set<string>()
    data.symptoms.forEach((s) => s.tags.forEach((t) => set.add(t)))
    return Array.from(set.values()).sort()
  }, [data.symptoms])

  const items = useMemo(() => {
    const query = q.trim().toLowerCase()
    return data.symptoms.filter((s) => {
      const matchesQuery =
        !query ||
        s.name.toLowerCase().includes(query) ||
        s.brief.toLowerCase().includes(query) ||
        s.tags.some((t) => t.toLowerCase().includes(query))
      const matchesTags = !selected.length || selected.every((t) => s.tags.includes(t))
      return matchesQuery && matchesTags
    })
  }, [q, selected, data.symptoms])

  function toggleTag(tag: string) {
    setSelected((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]))
  }

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--gray-600)]" size={18} />
          <input
            className="w-full pl-9 pr-3 py-2 rounded-md border border-[var(--border)] focus:outline-none focus-visible:ring-2 bg-white"
            placeholder="搜尋病症（名稱 / 摘要 / 標籤）"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        {selected.length > 0 && (
          <button className="btn-base btn-outline" onClick={() => setSelected([])}>清除篩選</button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {allTags.map((tag) => (
          <button
            key={tag}
            className={`px-3 py-1 rounded-full text-sm border ${selected.includes(tag) ? 'bg-[var(--pine)] text-white border-[var(--pine)]' : 'border-[var(--border)] bg-white'}`}
            onClick={() => toggleTag(tag)}
            aria-pressed={selected.includes(tag)}
          >
            #{tag}
          </button>
        ))}
      </div>

      {items.length === 0 ? (
        <div className="p-6 text-center text-[var(--gray-600)]">
          找不到符合的項目，請嘗試其他關鍵字或篩選條件。
        </div>
      ) : (
        <ul className="grid md:grid-cols-2 gap-3">
          {items.map((s) => (
            <li key={s.id} className="p-4 rounded-md border border-[var(--border)] bg-white">
              <h4 className="font-semibold">{s.name}</h4>
              <p className="text-sm text-[var(--gray-600)] mt-1">{s.brief}</p>
              <div className="flex flex-wrap gap-2 mt-2">
                {s.tags.map((t) => (
                  <span key={t} className="badge-accent">#{t}</span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}