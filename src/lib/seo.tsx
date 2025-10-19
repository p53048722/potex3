/**
 * SEO component to manage meta tags and JSON-LD.
 * Purpose: Set per-page metadata, Open Graph, canonical, and structured data.
 */
import { useEffect } from 'react'

export interface SeoProps {
  title: string
  description: string
  canonical?: string
  og?: { title?: string; description?: string; image?: string; url?: string; type?: string }
  jsonLd?: Record<string, any>
}

/**
 * Ensure or update a meta tag with given name or property.
 */
function upsertMeta(selector: string, attrs: Record<string, string>) {
  let el = document.querySelector<HTMLMetaElement>(selector)
  if (!el) {
    el = document.createElement('meta')
    document.head.appendChild(el)
  }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v))
}

export function Seo({ title, description, canonical, og, jsonLd }: SeoProps) {
  useEffect(() => {
    document.title = title
    upsertMeta('meta[name="description"]', { name: 'description', content: description })

    if (canonical) {
      let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')
      if (!link) {
        link = document.createElement('link')
        link.setAttribute('rel', 'canonical')
        document.head.appendChild(link)
      }
      link.setAttribute('href', canonical)
    }

    if (og) {
      if (og.title) upsertMeta('meta[property="og:title"]', { property: 'og:title', content: og.title })
      if (og.description)
        upsertMeta('meta[property="og:description"]', {
          property: 'og:description',
          content: og.description,
        })
      if (og.image)
        upsertMeta('meta[property="og:image"]', { property: 'og:image', content: og.image })
      if (og.url) upsertMeta('meta[property="og:url"]', { property: 'og:url', content: og.url })
      upsertMeta('meta[property="og:type"]', {
        property: 'og:type',
        content: og.type || 'website',
      })
      // Twitter basic
      upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
      if (og.title) upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: og.title })
      if (og.description)
        upsertMeta('meta[name="twitter:description"]', {
          name: 'twitter:description',
          content: og.description,
        })
      if (og.image)
        upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: og.image })
    }

    let jsonEl = document.getElementById('jsonld')
    if (jsonLd) {
      if (!jsonEl) {
        jsonEl = document.createElement('script')
        jsonEl.setAttribute('type', 'application/ld+json')
        jsonEl.id = 'jsonld'
        document.head.appendChild(jsonEl)
      }
      jsonEl.textContent = JSON.stringify(jsonLd)
    }
    return () => {
      // Do not remove tags on unmount to avoid flicker when navigating SPA.
    }
  }, [title, description, canonical, JSON.stringify(og), JSON.stringify(jsonLd)])

  return null
}