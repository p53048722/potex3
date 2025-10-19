/**
 * Hero component
 * Purpose: Top banner with large image, clinic name, slogan, quick info, and key CTAs.
 */
import CTAButtons from '../common/CTAButtons'
import { useDataStore } from '../../store/dataStore'
import { MapPin, Clock } from 'lucide-react'

export default function Hero() {
  const { data } = useDataStore()
  const c = data.clinic

  return (
    <section className="relative">
      <div className="relative h-[360px] md:h-[480px] overflow-hidden">
        <img
          src="https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/10a612ef-0bd5-4685-919f-f91a9dc378a1.jpg"
          alt="中醫自然氛圍"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full container-max px-4">
            <div className="max-w-2xl text-white">
              <h1 className="text-3xl md:text-5xl font-extrabold">{c.name}</h1>
              <p className="mt-2 text-base md:text-lg opacity-90">{c.slogan}</p>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <div className="inline-flex items-center gap-2">
                  <MapPin size={18} />
                  <span>{c.address}</span>
                </div>
                <div className="inline-flex items-center gap-2">
                  <Clock size={18} />
                  <span>派籌時間：上午 {c.openingTokens.am}；下午 {c.openingTokens.pm}</span>
                </div>
              </div>
              <div className="mt-6">
                <CTAButtons />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}