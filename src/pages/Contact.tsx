/**
 * Contact page
 * Purpose: Show contact methods and embedded map.
 */
import ContactPanel from '../components/ContactPanel'
import MapEmbed from '../components/MapEmbed'
import { Seo } from '../lib/seo'
import { useDataStore } from '../store/dataStore'

export default function ContactPage() {
  const { data } = useDataStore()
  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <Seo
        title={`${data.clinic.name}｜聯絡我們`}
        description="電話、地址、Email、Facebook、WhatsApp 與地圖。"
        canonical={`${data.seo.og.url}/#/contact`}
        og={{ ...data.seo.og, title: '聯絡我們' }}
      />
      <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-4">聯絡我們</h1>
      <ContactPanel />
      <div className="mt-4">
        <MapEmbed />
      </div>
    </main>
  )
}