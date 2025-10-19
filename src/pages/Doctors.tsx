/**
 * Doctors page
 * Purpose: Show doctor team with clear cards.
 */
import { useDataStore } from '../store/dataStore'
import DoctorCard from '../components/DoctorCard'
import { Seo } from '../lib/seo'

export default function DoctorsPage() {
  const { data } = useDataStore()
  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <Seo
        title={`${data.clinic.name}｜醫師團隊`}
        description="認識本診所醫師團隊與學歷、資格與應診日。"
        canonical={`${data.seo.og.url}/#/doctors`}
        og={{ ...data.seo.og, title: '醫師團隊' }}
      />
      <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-4">醫師團隊</h1>
      <div className="grid gap-4">
        {data.doctors.map((d) => (
          <DoctorCard key={d.id} doctor={d} />
        ))}
      </div>
    </main>
  )
}