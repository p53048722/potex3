/**
 * ContactPanel component
 * Purpose: Display contact methods with accessible clickable actions.
 */
import { Phone, MapPin, Mail, Facebook, MessageCircle } from 'lucide-react'
import { useDataStore } from '../store/dataStore'

export default function ContactPanel() {
  const { data } = useDataStore()
  const c = data.clinic

  const items = [
    { label: '電話', value: c.phone, href: `tel:${c.phone}`, icon: Phone },
    { label: '地址', value: c.address, href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`, icon: MapPin, external: true },
    { label: 'Email', value: c.email, href: `mailto:${c.email}`, icon: Mail },
    { label: 'Facebook', value: '前往專頁', href: c.facebook, icon: Facebook, external: true },
    { label: 'WhatsApp', value: '訊息洽詢', href: c.whatsapp, icon: MessageCircle, external: true },
  ]

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {items.map((i) => {
        const Icon = i.icon
        return (
          <a key={i.label} href={i.href} target={i.external ? '_blank' : undefined} rel={i.external ? 'noreferrer noopener' : undefined} className="card p-4 hover:shadow-soft">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-[var(--evergreen)] text-white inline-flex items-center justify-center">
                <Icon size={18} />
              </div>
              <div>
                <div className="font-semibold">{i.label}</div>
                <div className="text-sm text-[var(--gray-600)]">{i.value}</div>
              </div>
            </div>
          </a>
        )
      })}
    </div>
  )
}