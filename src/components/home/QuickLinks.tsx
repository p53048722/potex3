/**
 * QuickLinks component file
 * Purpose: Display prominent, accessible shortcuts to key pages and important external documents,
 * including the consent form link requested. Supports both internal routes and external links.
 */

import { Link } from 'react-router'
import type { ComponentType } from 'react'
import { Stethoscope, Users, BookOpen, MapPin, Info, FileText } from 'lucide-react'

/**
 * IconType
 * Purpose: Allow lucide-react icons with common props.
 */
type IconType = ComponentType<{ size?: number | string; className?: string }>

/**
 * NavItem
 * Purpose: Union type to represent either an internal route (to) or an external URL (href).
 */
type NavItem =
  | {
      to: string
      title: string
      desc: string
      Icon: IconType
      external?: false
    }
  | {
      href: string
      title: string
      desc: string
      Icon: IconType
      external: true
    }

/**
 * QuickLinks
 * Purpose: Render a grid of shortcut cards with unified styles and accessible labels.
 * Notes:
 *  - External links open in a new tab with rel="noopener noreferrer".
 *  - Internal links use react-router's Link to avoid full page reloads.
 */
export default function QuickLinks() {
  const items: NavItem[] = [
    { to: '/services', title: '服務與收費', desc: '診療項目、代煎、費用與就診派籌資訊', Icon: Stethoscope },
    { to: '/doctors', title: '醫師團隊', desc: '了解專業背景與擅長領域', Icon: Users },
    { to: '/articles', title: '醫學資訊', desc: '健康知識與保健文章精選', Icon: BookOpen },
    { to: '/contact', title: '聯絡與位置', desc: '地址、地圖、電話與通訊方式', Icon: MapPin },
    { to: '/about', title: '關於我們', desc: '品牌理念與環境介紹', Icon: Info },
    {
      href: 'https://www.fongec.com/consent.html',
      title: '中醫手法治療知情同意書',
      desc: '線上閱讀與下載',
      Icon: FileText,
      external: true,
    },
  ]

  return (
    <section aria-labelledby="quick-links" className="mx-auto w-full container-max px-4 my-8">
      <h2 id="quick-links" className="text-xl md:text-2xl font-bold text-[var(--evergreen)] mb-3">
        快速入口
      </h2>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => {
          /**
           * CardInner
           * Purpose: Reusable visual structure for both internal and external cards.
           */
          const CardInner = (
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-md bg-[var(--pine)]/15 text-[var(--pine)] flex items-center justify-center">
                <item.Icon size={20} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-[var(--gray-900)]">{item.title}</h3>
                  <span className="text-xs text-[var(--gray-600)] group-hover:text-[var(--evergreen)]">前往</span>
                </div>
                <p className="mt-1 text-sm text-[var(--gray-700)]">{item.desc}</p>
              </div>
            </div>
          )

          // Render internal vs. external destinations with consistent styles and a11y.
          if ('href' in item && item.external) {
            return (
              <a
                key={item.title}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group card p-4 border border-[var(--border)] hover:border-[var(--evergreen)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--evergreen)]"
                aria-label={item.title}
              >
                {CardInner}
              </a>
            )
          }

          return (
            <Link
              key={item.to}
              to={item.to}
              className="group card p-4 border border-[var(--border)] hover:border-[var(--evergreen)] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--evergreen)]"
              aria-label={item.title}
            >
              {CardInner}
            </Link>
          )
        })}
      </div>
    </section>
  )
}
