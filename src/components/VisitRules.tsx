/**
 * VisitRules component
 * Purpose: Present visit/queue rules and tips in a clear, scannable list.
 */

import { AlertTriangle } from 'lucide-react'

/**
 * VisitRules
 * Lists key rules and reminders for visiting and taking queue tokens.
 */
export default function VisitRules() {
  return (
    <div className="card p-4 border border-[var(--border)]">
      <div className="flex items-center gap-2 mb-2">
        <AlertTriangle className="text-[var(--evergreen)]" size={18} />
        <h3 className="text-base font-semibold text-[var(--gray-900)]">就診規則與提示</h3>
      </div>
      <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--gray-700)]">
        <li>派籌時間：上午與下午各一場，請依現場公告排隊領籌。</li>
        <li>每人每次限取一籌，代取請事先告知櫃台並遵守規範。</li>
        <li>逾時過號請至櫃台協助安排，可能需等待下一輪叫號。</li>
        <li>首次就診請攜帶有效證件與既往病歷或藥單，便於醫師評估。</li>
        <li>服藥或針灸後若有不適，請立即向櫃台或醫師反映。</li>
      </ul>
    </div>
  )
}
