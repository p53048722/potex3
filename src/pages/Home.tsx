/**
 * Home page
 * Purpose: Landing page with Hero, Highlights, QuickLinks, and AnnouncementList.
 */
import Hero from '../components/home/Hero'
import Highlights from '../components/home/Highlights'
import QuickLinks from '../components/home/QuickLinks'
import AnnouncementList from '../components/AnnouncementList'
import { Seo } from '../lib/seo'
import { useDataStore } from '../store/dataStore'

export default function Home() {
  const { data } = useDataStore()
  return (
    <>
      <Seo
        title={data.seo.title}
        description={data.seo.description}
        canonical={data.seo.og.url}
        og={data.seo.og}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'MedicalClinic',
          name: data.clinic.name,
          description:
            '提供內外婦兒中醫診療、針灸、手法復位、拔罐、刮痧、場效應治療。接受醫療券與長者優惠。',
          address: data.clinic.address,
          telephone: data.clinic.phone,
          url: data.seo.og.url,
        }}
      />
      <Hero />
      <Highlights />
      <QuickLinks />
      <AnnouncementList />
    </>
  )
}