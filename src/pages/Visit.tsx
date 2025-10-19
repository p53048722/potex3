/**
 * Visit page (Merged Notice)
 * Purpose: Keep legacy route /visit valid. Inform users that content is merged into Services.
 */
import { Link } from 'react-router'
import { Seo } from '../lib/seo'
import { useDataStore } from '../store/dataStore'
import { ArrowRight } from 'lucide-react'

/**
 * VisitPage
 * Shows a friendly message and a CTA to Services page.
 */
export default function VisitPage() {
  const { data } = useDataStore()
  const canonical = `${data.seo.og.url}/#/visit`

  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <Seo
        title={`${data.clinic.name}｜就診與派籌（已合併）`}
        description="就診與派籌內容已合併至「服務與收費」頁面（包含值班、規則、優惠）。"
        canonical={canonical}
        og={{ ...data.seo.og, title: '就診與派籌（已合併）', url: canonical }}
      />
      <div className="card p-6">
        <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-2">就診與派籌</h1>
        <p className="text-[var(--gray-600)]">本頁內容已整合至「服務與收費」。請前往該頁查看最新資訊（值班、規則、優惠）。</p>
        <Link to="/services" className="btn-base btn-primary inline-flex items-center gap-2 mt-4">
          前往服務與收費 <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  )
}
