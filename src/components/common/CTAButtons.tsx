/**
 * CTAButtons component
 * Purpose: Reusable cluster of primary/secondary CTAs for phone, map, Facebook, and WhatsApp.
 */
import { Phone, MapPin, Facebook, MessageCircle } from 'lucide-react'
import { useDataStore } from '../../store/dataStore'

export default function CTAButtons() {
  const { data } = useDataStore()
  const c = data.clinic

  const items = [
    { label: '撥打電話', href: `tel:${c.phone}`, icon: Phone, style: 'btn-primary' },
    {
      label: '查看地圖',
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`,
      icon: MapPin,
      style: 'btn-secondary',
      external: true,
    },
    { label: 'Facebook 查詢', href: c.facebook, icon: Facebook, style: 'btn-outline', external: true },
    { label: 'WhatsApp', href: c.whatsapp, icon: MessageCircle, style: 'btn-outline', external: true },
  ]

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((i) => {
        const Icon = i.icon
        return (
          <a
            key={i.label}
            href={i.href}
            target={i.external ? '_blank' : undefined}
            rel={i.external ? 'noreferrer noopener' : undefined}
            className={`btn-base ${i.style} inline-flex items-center gap-2`}
          >
            <Icon size={18} />
            <span>{i.label}</span>
          </a>
        )
      })}
    </div>
  )
}