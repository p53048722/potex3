/**
 * DecoctionNotice component
 * Purpose: Show decoction fees and shipping details with clear emphasis.
 */
import { useDataStore } from '../store/dataStore'
import { Info } from 'lucide-react'

export default function DecoctionNotice() {
  const { data } = useDataStore()
  const d = data.decoction

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-2">
        <Info size={18} className="text-[var(--accent-brown)]" />
        <h3 className="font-bold text-[var(--evergreen)]">代煎服務（由阜康煎藥中心提供）</h3>
      </div>
      <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm">
        <li><span className="font-semibold">代煎費：</span>{d.feePerDay}</li>
        <li><span className="font-semibold">基本運費：</span>{d.baseShipping}</li>
        <li><span className="font-semibold">額外運費：</span>{d.addShipping}</li>
        <li><span className="font-semibold">加急運費：</span>{d.rush}</li>
      </ul>
    </div>
  )
}