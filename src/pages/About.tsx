/**
 * About page
 * Purpose: Present clinic philosophy and mission in bullet points.
 */
import { Seo } from '../lib/seo'
import { useDataStore } from '../store/dataStore'
import { CheckCircle2 } from 'lucide-react'

export default function AboutPage() {
  const { data } = useDataStore()
  const items = [
    '專業中醫服務與個人化方案',
    '安全可靠之傳統中藥材與濃縮中藥',
    '嚴謹、清潔、衛生的針灸與治療流程',
    '中醫藥助理團隊配合，提升品質與效率',
  ]
  const mission = '以專業與誠信守護社群健康，讓醫療更負擔得輕'

  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <Seo
        title={`${data.clinic.name}｜關於我們`}
        description="診所理念與承諾、使命宣言。"
        canonical={`${data.seo.og.url}/#/about`}
        og={{ ...data.seo.og, title: '關於我們' }}
      />
      <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-4">關於我們</h1>
      <div className="card p-4">
        <h2 className="font-semibold mb-2">診所理念與承諾</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {items.map((t, idx) => (
            <li key={idx} className="inline-flex items-center gap-2">
              <CheckCircle2 size={18} className="text-[var(--pine)]" /> {t}
            </li>
          ))}
        </ul>
      </div>
      <div className="card p-4 mt-4">
        <h2 className="font-semibold mb-2">使命宣言</h2>
        <p className="text-[var(--gray-900)]">{mission}</p>
      </div>
    </main>
  )
}