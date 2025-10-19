/**
 * PriceNotes component
 * Purpose: Show warning notes and quality assurance statements.
 */
import { useDataStore } from '../store/dataStore'
import { AlertTriangle, ShieldCheck, Check } from 'lucide-react'

export default function PriceNotes() {
  const { data } = useDataStore()
  const notes = data.notes
  const quality = [
    '優質傳統中藥材',
    'G.M.P. 濃縮顆粒',
    '嚴謹配藥流程',
    '一次性國際認證針具',
  ]
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle size={18} className="text-[var(--accent-brown)]" />
          <h3 className="font-bold">備註與提醒</h3>
        </div>
        <ul className="list-disc ml-5 text-sm leading-7">
          {notes.map((n, idx) => <li key={idx}>{n}</li>)}
        </ul>
      </div>
      <div className="card p-4">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck size={18} className="text-[var(--evergreen)]" />
          <h3 className="font-bold">品質保證</h3>
        </div>
        <ul className="grid sm:grid-cols-2 gap-2">
          {quality.map((q, idx) => (
            <li key={idx} className="inline-flex items-center gap-2 text-sm">
              <Check size={16} className="text-[var(--pine)]" /> {q}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}