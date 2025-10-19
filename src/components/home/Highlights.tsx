/**
 * Highlights component
 * Purpose: Show key bullet points with icons.
 */
import { ShieldCheck, Leaf, Syringe, Pill, BadgePercent } from 'lucide-react'

const highlights = [
  { icon: Leaf, text: '專業中醫藥服務（內、外、婦、兒）' },
  { icon: Syringe, text: '針灸、手法復位、拔罐、場效應治療' },
  { icon: Pill, text: '優質傳統中藥材與 G.M.P. 標準濃縮中藥顆粒' },
  { icon: ShieldCheck, text: '一次性國際認證針具，衛生安全' },
  { icon: BadgePercent, text: '接受醫療券；長者及特定團體享九折優惠' },
]

export default function Highlights() {
  return (
    <section className="mx-auto w-full container-max px-4 mt-8">
      <div className="grid md:grid-cols-5 gap-4">
        {highlights.map((h, idx) => {
          const Icon = h.icon
          return (
            <div key={idx} className="card p-4 shadow-soft">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-md bg-[var(--evergreen)] text-white inline-flex items-center justify-center">
                  <Icon size={18} />
                </div>
                <p className="text-sm leading-6">{h.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}