/**
 * Services page
 * Purpose: Services &amp; Pricing with cards, decoction info, price notes,
 * and merged Visit &amp; Queue section (DutySchedule, rules, voucher info).
 */
import ServiceCards from '../components/ServiceCards'
import DecoctionNotice from '../components/DecoctionNotice'
import PriceNotes from '../components/PriceNotes'
import DutySchedule from '../components/DutySchedule'
import VisitRules from '../components/VisitRules'
import VoucherBenefits from '../components/VoucherBenefits'
import { Seo } from '../lib/seo'
import { useDataStore } from '../store/dataStore'

/**
 * ServicesPage
 * Integrates all service-related info plus visit &amp; queue details in one place.
 */
export default function ServicesPage() {
  const { data } = useDataStore()
  const canonical = `${data.seo.og.url}/#/services`

  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <Seo
        title={`${data.clinic.name}｜服務與收費`}
        description="清楚呈現診療費用、治療項目、代煎與運費資訊，並包含就診與派籌（值班、規則、優惠）。"
        canonical={canonical}
        og={{ ...data.seo.og, title: '服務與收費', url: canonical }}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: '服務與收費',
          isPartOf: { '@type': 'WebSite', name: data.clinic.name, url: data.seo.og.url },
        }}
      />
      <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-4">服務與收費</h1>
      <ServiceCards />
      <div className="mt-4">
        <DecoctionNotice />
      </div>
      <div className="mt-4">
        <PriceNotes />
      </div>

      <section className="mt-8" aria-labelledby="visit-queue">
        <h2 id="visit-queue" className="text-xl font-bold text-[var(--evergreen)] mb-3">就診與派籌</h2>
        <div className="mb-4">
          <DutySchedule />
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          <VisitRules />
          <VoucherBenefits />
        </div>
      </section>
    </main>
  )
}
