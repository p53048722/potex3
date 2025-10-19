/**
 * Global types for clinic data models.
 * Purpose: Define the schema used across store, pages, and admin forms, including articles.
 */

export interface ClinicInfo {
  name: string
  slogan: string
  phone: string
  email: string
  address: string
  facebook: string
  whatsapp: string
  openingTokens: {
    am: string
    pm: string
  }
}

export interface ServiceItem {
  id: string
  name: string
  priceText: string
  category: string
  desc?: string
  flags?: string[]
}

export interface DecoctionInfo {
  feePerDay: string
  baseShipping: string
  addShipping: string
  rush: string
}

export interface DoctorItem {
  id: string
  name: string
  degrees: string[]
  qualification: string
  dutyDays: string[]
  photoUrl?: string
}

export interface AnnouncementItem {
  id: string
  title: string
  content: string
  pinned: boolean
  expiresAt: string | null
  createdAt: string
  updatedAt: string
}

export interface FaqItem {
  id: string
  question: string
  answer: string
  category: string
}

export interface SymptomItem {
  id: string
  name: string
  brief: string
  tags: string[]
  body: string
}

/**
 * ArticleItem
 * Purpose: Content model for "醫學資訊" articles.
 */
export interface ArticleItem {
  id: string
  title: string
  excerpt: string
  body: string
  coverUrl?: string
  category?: string
  tags?: string[]
  author?: string
  published: boolean
  createdAt: string
  updatedAt: string
}

export interface SEOConfig {
  title: string
  description: string
  og: {
    title: string
    description: string
    image: string
    url: string
    type: string
  }
}

export interface ScheduleMap {
  Mon: string[]
  Tue: string[]
  Wed: string[]
  Thu: string[]
  Fri: string[]
  Sat: string[]
  Sun: string[]
}

/**
 * ClinicData
 * Note: "articles" is optional for backward compatibility with existing seed data.
 */
export interface ClinicData {
  clinic: ClinicInfo
  services: ServiceItem[]
  decoction: DecoctionInfo
  notes: string[]
  doctors: DoctorItem[]
  announcements: AnnouncementItem[]
  faq: FaqItem[]
  symptoms: SymptomItem[]
  seo: SEOConfig
  schedule: ScheduleMap
  articles?: ArticleItem[]
}
