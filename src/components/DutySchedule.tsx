/**
 * DutySchedule component
 * Purpose: Show weekly duty schedule mapping weekdays to doctors.
 */
import { useDataStore } from '../store/dataStore'

const WEEK_ORDER: (keyof import('../types').ScheduleMap)[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const WEEK_LABEL: Record<string, string> = {
  Mon: '週一',
  Tue: '週二',
  Wed: '週三',
  Thu: '週四',
  Fri: '週五',
  Sat: '週六',
  Sun: '週日',
}

export default function DutySchedule() {
  const { data } = useDataStore()
  const doctorMap = Object.fromEntries(data.doctors.map((d) => [d.id, d.name]))

  return (
    <div className="card p-4">
      <h3 className="font-bold text-[var(--evergreen)] mb-2">值班與應診</h3>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
        {WEEK_ORDER.map((w) => (
          <div key={w} className="p-3 rounded-md border border-[var(--border)] bg-white">
            <div className="font-semibold">{WEEK_LABEL[w]}</div>
            <div className="text-sm text-[var(--gray-600)] mt-1">
              {data.schedule[w].length
                ? data.schedule[w].map((id) => doctorMap[id] || id).join('、')
                : '—'}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}