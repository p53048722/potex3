/**
 * VoucherBenefits component
 * Purpose: Summarize Elderly Health Care Voucher and other benefits.
 */

import { Wallet } from 'lucide-react'

/**
 * VoucherBenefits
 * Provides quick guidance on available vouchers/benefits for patients.
 */
export default function VoucherBenefits() {
  return (
    <div className="card p-4 border border-[var(--border)]">
      <div className="flex items-center gap-2 mb-2">
        <Wallet className="text-[var(--evergreen)]" size={18} />
        <h3 className="text-base font-semibold text-[var(--gray-900)]">長者醫療券與優惠</h3>
      </div>
      <ul className="list-disc pl-5 space-y-2 text-sm text-[var(--gray-700)]">
        <li>本院接受香港政府長者醫療券，請於結帳前出示身份證明。</li>
        <li>部分治療項目可享長者與學生優惠，依現場公告為準。</li>
        <li>如需收據報銷，請於看診前向櫃台登記抬頭與資料。</li>
        <li>實際收費以醫師診斷與處方為準；如有疑問可向櫃台查詢。</li>
      </ul>
    </div>
  )
}
