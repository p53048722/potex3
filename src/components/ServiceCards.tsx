/**
 * ServiceCards component
 * Purpose: Present services and pricing in clear, accessible cards grouped by category.
 */
import { useMemo } from 'react'
import { useDataStore } from '../store/dataStore'

export default function ServiceCards() {
  const { data } = useDataStore()

  const grouped = useMemo(() => {
    const map = new Map<string, typeof data.services>()
    for (const s of data.services) {
      const arr = map.get(s.category) || []
      arr.push(s)
      map.set(s.category, arr)
    }
    return Array.from(map.entries())
  }, [data.services])

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {grouped.map(([cat, items]) => (
        <div key={cat} className="card p-4">
          <h3 className="font-bold text-[var(--evergreen)] mb-2">{cat}</h3>
          <ul className="divide-y divide-[var(--border)]">
            {items.map((s) => (
              <li key={s.id} className="py-3 flex items-start justify-between gap-3">
                <div>
                  <div className="font-semibold">{s.name}</div>
                  {s.desc && <div className="text-xs text-[var(--gray-600)]">{s.desc}</div>}
                </div>
                <div className="text-[var(--pine)] font-bold whitespace-nowrap">{s.priceText}</div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}