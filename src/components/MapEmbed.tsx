/**
 * MapEmbed component
 * Purpose: Embed Google map iframe to show clinic location.
 * Note: Uses textual address only; no coordinates required.
 */
import { useDataStore } from '../store/dataStore'

export default function MapEmbed() {
  const { data } = useDataStore()
  const addr = data.clinic.address
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(addr)}&output=embed`
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`

  return (
    <div className="card overflow-hidden">
      <div className="aspect-[16/9] w-full">
        <iframe
          title="Google 地圖"
          src={mapSrc}
          loading="lazy"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          referrerPolicy="no-referrer-when-downgrade"
          aria-label="診所地圖"
        />
      </div>
      <div className="p-4">
        <a className="btn-base btn-outline" href={mapLink} target="_blank" rel="noreferrer noopener">
          在 Google 地圖開啟
        </a>
      </div>
    </div>
  )
}