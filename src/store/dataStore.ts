/**
 * Zustand data store for clinic content.
 * Purpose: Centralize state, persist to localStorage, and allow Admin CRUD, including articles.
 */
import { create } from 'zustand'
import type {
  ClinicData,
  AnnouncementItem,
  DoctorItem,
  ServiceItem,
  FaqItem,
  SymptomItem,
  ArticleItem,
} from '../types'
import { defaultData } from '../lib/seed'
import { loadFromGist, saveToGist, checkGistStatus } from '../lib/gistSync'

const STORAGE_KEY = 'clinicDataV1'

/**
 * normalizeData
 * Purpose: Ensure backward compatibility by injecting missing fields (e.g., articles).
 */
function normalizeData(raw: any): ClinicData {
  const d: any = { ...raw }
  if (!Array.isArray(d.articles)) d.articles = []
  return d as ClinicData
}

/**
 * Load persisted data from localStorage or fallback to seed.
 * Notes: Use normalizeData to tolerate older seeds without "articles".
 */
function loadData(): ClinicData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      return normalizeData(JSON.parse(raw))
    }
  } catch (e) {
    console.warn('Failed to load data, using defaults', e)
  }
  // Cast to any to avoid type mismatch if seed is older than current interface
  return normalizeData(defaultData as any)
}

/**
 * Persist data into localStorage.
 */
function saveData(data: ClinicData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (e) {
    console.warn('Failed to save data', e)
  }
}

interface DataState {
  data: ClinicData
  setData: (data: ClinicData) => void

  // CRUD: Announcements
  addAnnouncement: (a: AnnouncementItem) => void
  updateAnnouncement: (a: AnnouncementItem) => void
  deleteAnnouncement: (id: string) => void

  // CRUD: Doctors
  addDoctor: (d: DoctorItem) => void
  updateDoctor: (d: DoctorItem) => void
  deleteDoctor: (id: string) => void

  // CRUD: Services
  addService: (s: ServiceItem) => void
  updateService: (s: ServiceItem) => void
  deleteService: (id: string) => void

  // CRUD: FAQ
  addFaq: (f: FaqItem) => void
  updateFaq: (f: FaqItem) => void
  deleteFaq: (id: string) => void

  // CRUD: Symptoms
  addSymptom: (s: SymptomItem) => void
  updateSymptom: (s: SymptomItem) => void
  deleteSymptom: (id: string) => void

  // CRUD: Articles
  addArticle: (a: ArticleItem) => void
  updateArticle: (a: ArticleItem) => void
  deleteArticle: (id: string) => void

  // Export/Import
  exportJson: () => string
  importJson: (json: string) => void

  // 云端同步
  syncToCloud: () => Promise<{ success: boolean; message: string }>
  syncFromCloud: () => Promise<{ success: boolean; message: string }>
  checkCloudStatus: () => Promise<{ success: boolean; message: string; version?: any }>
}

export const useDataStore = create<DataState>((set, get) => ({
  data: loadData(),
  setData: (data) => {
    const normalized = normalizeData(data)
    saveData(normalized)
    set({ data: normalized })
  },

  addAnnouncement: (a) => {
    const base = normalizeData(get().data)
    const d = { ...base, announcements: [a, ...base.announcements] }
    saveData(d)
    set({ data: d })
  },
  updateAnnouncement: (a) => {
    const base = normalizeData(get().data)
    const d = {
      ...base,
      announcements: base.announcements.map((x) => (x.id === a.id ? a : x)),
    }
    saveData(d)
    set({ data: d })
  },
  deleteAnnouncement: (id) => {
    const base = normalizeData(get().data)
    const d = {
      ...base,
      announcements: base.announcements.filter((x) => x.id !== id),
    }
    saveData(d)
    set({ data: d })
  },

  addDoctor: (doc) => {
    const base = normalizeData(get().data)
    const d = { ...base, doctors: [...base.doctors, doc] }
    saveData(d)
    set({ data: d })
  },
  updateDoctor: (doc) => {
    const base = normalizeData(get().data)
    const d = {
      ...base,
      doctors: base.doctors.map((x) => (x.id === doc.id ? doc : x)),
    }
    saveData(d)
    set({ data: d })
  },
  deleteDoctor: (id) => {
    const base = normalizeData(get().data)
    const d = { ...base, doctors: base.doctors.filter((x) => x.id !== id) }
    saveData(d)
    set({ data: d })
  },

  addService: (s) => {
    const base = normalizeData(get().data)
    const d = { ...base, services: [...base.services, s] }
    saveData(d)
    set({ data: d })
  },
  updateService: (s) => {
    const base = normalizeData(get().data)
    const d = {
      ...base,
      services: base.services.map((x) => (x.id === s.id ? s : x)),
    }
    saveData(d)
    set({ data: d })
  },
  deleteService: (id) => {
    const base = normalizeData(get().data)
    const d = { ...base, services: base.services.filter((x) => x.id !== id) }
    saveData(d)
    set({ data: d })
  },

  addFaq: (f) => {
    const base = normalizeData(get().data)
    const d = { ...base, faq: [...base.faq, f] }
    saveData(d)
    set({ data: d })
  },
  updateFaq: (f) => {
    const base = normalizeData(get().data)
    const d = { ...base, faq: base.faq.map((x) => (x.id === f.id ? f : x)) }
    saveData(d)
    set({ data: d })
  },
  deleteFaq: (id) => {
    const base = normalizeData(get().data)
    const d = { ...base, faq: base.faq.filter((x) => x.id !== id) }
    saveData(d)
    set({ data: d })
  },

  addSymptom: (s) => {
    const base = normalizeData(get().data)
    const d = { ...base, symptoms: [...base.symptoms, s] }
    saveData(d)
    set({ data: d })
  },
  updateSymptom: (s) => {
    const base = normalizeData(get().data)
    const d = {
      ...base,
      symptoms: base.symptoms.map((x) => (x.id === s.id ? s : x)),
    }
    saveData(d)
    set({ data: d })
  },
  deleteSymptom: (id) => {
    const base = normalizeData(get().data)
    const d = { ...base, symptoms: base.symptoms.filter((x) => x.id !== id) }
    saveData(d)
    set({ data: d })
  },

  // Articles
  addArticle: (a) => {
    const base = normalizeData(get().data)
    const list = Array.isArray(base.articles) ? base.articles : []
    const d = normalizeData({ ...base, articles: [a, ...list] })
    saveData(d)
    set({ data: d })
  },
  updateArticle: (a) => {
    const base = normalizeData(get().data)
    const list = Array.isArray(base.articles) ? base.articles : []
    const d = normalizeData({
      ...base,
      articles: list.map((x) => (x.id === a.id ? a : x)),
    })
    saveData(d)
    set({ data: d })
  },
  deleteArticle: (id) => {
    const base = normalizeData(get().data)
    const list = Array.isArray(base.articles) ? base.articles : []
    const d = normalizeData({
      ...base,
      articles: list.filter((x) => x.id !== id),
    })
    saveData(d)
    set({ data: d })
  },

  exportJson: () => JSON.stringify(get().data, null, 2),
  importJson: (json: string) => {
    const parsed = JSON.parse(json)
    const normalized = normalizeData(parsed)
    saveData(normalized)
    set({ data: normalized })
  },

  // 云端同步方法
  syncToCloud: async () => {
    try {
      const result = await saveToGist(get().data)
      return {
        success: result.success,
        message: result.message
      }
    } catch (error) {
      return {
        success: false,
        message: `同步到云端失败: ${error instanceof Error ? error.message : '未知错误'}`
      }
    }
  },

  syncFromCloud: async () => {
    try {
      const result = await loadFromGist()
      if (result.success && result.data) {
        const normalized = normalizeData(result.data)
        saveData(normalized)
        set({ data: normalized })
        return {
          success: true,
          message: '从云端同步数据成功'
        }
      }
      return {
        success: false,
        message: result.message
      }
    } catch (error) {
      return {
        success: false,
        message: `从云端同步失败: ${error instanceof Error ? error.message : '未知错误'}`
      }
    }
  },

  checkCloudStatus: async () => {
    try {
      const result = await checkGistStatus()
      return {
        success: result.success,
        message: result.message,
        version: result.data
      }
    } catch (error) {
      return {
        success: false,
        message: `检查云端状态失败: ${error instanceof Error ? error.message : '未知错误'}`
      }
    }
  },
}))