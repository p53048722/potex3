/**
 * Navbar component
 * Purpose: Sticky top navigation with desktop links and mobile drawer; includes global CTA buttons.
 * Note: 「聯絡我們」與品牌副標（slogan）已依需求移除。
 */
import { Link, NavLink } from 'react-router'
import { useState } from 'react'
import { Phone, MapPin, Facebook, MessageCircle, Menu, X } from 'lucide-react'
import { useDataStore } from '../../store/dataStore'

/**
 * navLinkClass
 * Purpose: Provide active/inactive styles for NavLink.
 */
function navLinkClass({ isActive }: { isActive: boolean }) {
  return [
    'px-3 py-2 rounded-md text-sm font-semibold',
    isActive ? 'bg-[var(--pine)] text-white' : 'text-[var(--gray-900)] hover:bg-[var(--border)]',
  ].join(' ')
}

/**
 * Navbar
 * Description: Top navigation bar with brand (slogan hidden), page links (without 「聯絡我們」), and CTA icons.
 */
export default function Navbar() {
  const { data } = useDataStore()
  const [open, setOpen] = useState(false)
  const c = data.clinic

  /**
   * ctaItems
   * Purpose: Quick external actions for contact and map.
   */
  const ctaItems = [
    { label: '撥打電話', href: `tel:${c.phone}`, icon: Phone },
    {
      label: '查看地圖',
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(c.address)}`,
      icon: MapPin,
      external: true,
    },
    { label: 'Facebook', href: c.facebook, icon: Facebook, external: true },
    { label: 'WhatsApp', href: c.whatsapp, icon: MessageCircle, external: true },
  ]

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-[var(--border)]">
      <div className="mx-auto w-full container-max px-4">
        <div className="flex items-center justify-between h-16">
          {/* Brand (slogan removed) */}
          <Link to="/" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2">
            <div className="w-9 h-9 rounded-full bg-[var(--evergreen)]" />
            <div className="flex flex-col">
              <span className="text-lg font-bold text-[var(--evergreen)]">{c.name}</span>
            </div>
          </Link>

          {/* Desktop Nav (Contact removed) */}
          <nav className="hidden md:flex items-center gap-1">
            <NavLink to="/" className={navLinkClass}>
              首頁
            </NavLink>
            <NavLink to="/services" className={navLinkClass}>
              服務與收費
            </NavLink>
            <NavLink to="/doctors" className={navLinkClass}>
              醫師團隊
            </NavLink>
            <NavLink to="/articles" className={navLinkClass}>
              醫學資訊
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              關於我們
            </NavLink>
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-2">
            {ctaItems.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer noopener' : undefined}
                  className="btn-base btn-outline inline-flex items-center gap-2"
                >
                  <Icon size={18} />
                  <span className="sr-only md:not-sr-only">{item.label}</span>
                </a>
              )
            })}
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[var(--border)]"
            aria-label="開啟選單"
            onClick={() => setOpen(true)}
          >
            <Menu />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-soft p-4 flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-[var(--evergreen)]">{c.name}</span>
              <button
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[var(--border)]"
                onClick={() => setOpen(false)}
                aria-label="關閉選單"
              >
                <X />
              </button>
            </div>

            {/* Mobile Nav (Contact removed) */}
            <div className="flex flex-col gap-2">
              <NavLink to="/" className={navLinkClass} onClick={() => setOpen(false)}>
                首頁
              </NavLink>
              <NavLink to="/services" className={navLinkClass} onClick={() => setOpen(false)}>
                服務與收費
              </NavLink>
              <NavLink to="/doctors" className={navLinkClass} onClick={() => setOpen(false)}>
                醫師團隊
              </NavLink>
              <NavLink to="/articles" className={navLinkClass} onClick={() => setOpen(false)}>
                醫學資訊
              </NavLink>
              <NavLink to="/about" className={navLinkClass} onClick={() => setOpen(false)}>
                關於我們
              </NavLink>
            </div>

            {/* Mobile CTAs */}
            <div className="mt-6 border-t border-[var(--border)] pt-4 grid grid-cols-2 gap-2">
              {ctaItems.map((item) => {
                const Icon = item.icon
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noreferrer noopener' : undefined}
                    className="btn-base btn-outline inline-flex items-center gap-2 justify-center"
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
