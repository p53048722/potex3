/**
 * Footer component
 * Purpose: Site-wide footer with quick links, copyright, and disclaimer.
 */
import { Link } from 'react-router'
import { useDataStore } from '../../store/dataStore'

export default function Footer() {
  const { data } = useDataStore()
  return (
    <footer className="mt-12 border-t border-[var(--border)] bg-white">
      <div className="mx-auto w-full container-max px-4 py-8">
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="text-lg font-bold text-[var(--evergreen)] mb-2">{data.clinic.name}</h4>
            <p className="text-sm text-[var(--gray-600)]">{data.clinic.slogan}</p>
          </div>
          <nav>
            <h5 className="font-semibold mb-2">快速連結</h5>
            <ul className="grid gap-1 text-sm">
              <li><Link to="/services" className="underline decoration-[var(--border)] hover:decoration-[var(--evergreen)]">服務與收費</Link></li>
              <li><Link to="/doctors" className="underline decoration-[var(--border)] hover:decoration-[var(--evergreen)]">醫師團隊</Link></li>
              <li><Link to="/contact" className="underline decoration-[var(--border)] hover:decoration-[var(--evergreen)]">聯絡我們</Link></li>
              <li><Link to="/admin" className="underline decoration-[var(--border)] hover:decoration-[var(--evergreen)]">Admin</Link></li>
            </ul>
          </nav>
          <div>
            <h5 className="font-semibold mb-2">聲明</h5>
            <p className="text-sm text-[var(--gray-600)]">
              本網站資訊僅供一般參考，實際診療與收費以診所現場公布為準。
            </p>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-[var(--border)] text-sm text-[var(--gray-600)] flex items-center justify-between">
          <span>© {new Date().getFullYear()} {data.clinic.name}。保留所有權利。</span>
          <a className="underline hover:text-[var(--evergreen)]" href={data.clinic.facebook} target="_blank" rel="noreferrer noopener">Facebook</a>
        </div>
      </div>
    </footer>
  )
}