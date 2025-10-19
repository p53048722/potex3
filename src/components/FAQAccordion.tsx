/**
 * FAQAccordion component
 * Purpose: Accessible collapsible list for common questions.
 */
import { useDataStore } from '../store/dataStore'

export default function FAQAccordion() {
  const { data } = useDataStore()
  if (!data.faq.length) return null
  return (
    <div className="grid gap-2">
      {data.faq.map((f) => (
        <details key={f.id} className="card p-4">
          <summary className="font-semibold cursor-pointer">{f.question}</summary>
          <div className="mt-2 text-sm leading-7 text-[var(--gray-900)]">{f.answer}</div>
          <div className="mt-2"><span className="badge-accent">{f.category}</span></div>
        </details>
      ))}
    </div>
  )
}