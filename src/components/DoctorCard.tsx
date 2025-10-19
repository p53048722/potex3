/**
 * DoctorCard component
 * Purpose: Present doctor's portrait, name, schedule, degrees, and qualification.
 */
import type { DoctorItem } from '../types'

interface Props {
  doctor: DoctorItem
}

export default function DoctorCard({ doctor }: Props) {
  return (
    <article className="card overflow-hidden shadow-soft">
      <div className="grid md:grid-cols-3">
        <div className="md:col-span-1 bg-[var(--sand)]">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <img
              src={doctor.photoUrl || 'https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/ee83397d-baad-427f-9a1d-58320992bf70.jpg'}
              alt={`${doctor.name} 形象照`}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="md:col-span-2 p-4">
          <h3 className="text-xl font-bold text-[var(--evergreen)]">{doctor.name}</h3>
          <p className="text-sm text-[var(--gray-600)] mt-1">應診日：{doctor.dutyDays.join('、')}</p>
          <div className="mt-3">
            <h4 className="font-semibold">學歷</h4>
            <ul className="list-disc ml-5 text-sm mt-1">
              {doctor.degrees.map((d, idx) => <li key={idx}>{d}</li>)}
            </ul>
          </div>
          <div className="mt-3">
            <h4 className="font-semibold">資格</h4>
            <p className="text-sm">{doctor.qualification}</p>
          </div>
        </div>
      </div>
    </article>
  )
}