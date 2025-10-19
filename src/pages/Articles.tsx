/**
 * Articles page (Medical Info)
 * Purpose: Public list of medical articles with search, sort, filter (published/drafts), and draft preview.
 * UX: Default shows Published. Each card uses excerpt; Drafts have a badge. Preview opens a modal.
 */
import { Seo } from '../lib/seo'
import { useDataStore } from '../store/dataStore'
import { useMemo, useState } from 'react'
import { Search, Filter, Eye, X, Tag } from 'lucide-react'

type FilterKey = 'published' | 'drafts' | 'all'
type SortKey = 'new' | 'old' | 'title'

/**
 * formatDate
 * Purpose: Short date formatter for cards.
 */
function formatDate(iso?: string) {
  if (!iso) return ''
  try {
    return new Date(iso).toLocaleDateString()
  } catch {
    return ''
  }
}

export default function ArticlesPage() {
  const { data } = useDataStore()
  const articles = data.articles || []

  // UI state
  const [q, setQ] = useState('')
  const [filter, setFilter] = useState<FilterKey>('published')
  const [sort, setSort] = useState<SortKey>('new')
  const [previewId, setPreviewId] = useState<string | null>(null)

  // Derived list with search/filter/sort
  const list = useMemo(() => {
    const keyword = q.trim().toLowerCase()
    let arr = articles.slice()

    // Filter by status
    if (filter === 'published') arr = arr.filter((a) => !!a.published)
    if (filter === 'drafts') arr = arr.filter((a) => !a.published)

    // Search in title/excerpt/body/tags/category
    if (keyword) {
      arr = arr.filter((a) => {
        const hay = [
          a.title,
          a.excerpt,
          a.body,
          a.category || '',
          ...(a.tags || []),
          a.author || '',
        ]
          .join(' ')
          .toLowerCase()
        return hay.includes(keyword)
      })
    }

    // Sort
    arr.sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'old') return (new Date(a.createdAt).getTime() || 0) - (new Date(b.createdAt).getTime() || 0)
      // default: new
      return (new Date(b.createdAt).getTime() || 0) - (new Date(a.createdAt).getTime() || 0)
    })
    return arr
  }, [articles, q, filter, sort])

  const preview = list.find((x) => x.id === previewId) || articles.find((x) => x.id === previewId) || null

  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <Seo
        title={`${data.clinic.name}｜醫學資訊`}
        description="醫學資訊與衛教文章，支援搜尋、排序、草稿預覽。"
        canonical={`${data.seo.og.url}/#/articles`}
        og={{ ...data.seo.og, title: '醫學資訊' }}
      />

      <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-4">醫學資訊</h1>

      {/* Controls */}
      <div className="card p-4 mb-4 border border-[var(--border)] bg-white">
        <div className="grid gap-3 md:grid-cols-3">
          {/* Search */}
          <label className="relative block md:col-span-1" aria-label="搜尋文章">
            <span className="absolute left-2 top-1/2 -translate-y-1/2 text-[var(--gray-600)]">
              <Search size={18} />
            </span>
            <input
              className="w-full pl-8 pr-3 py-2 rounded-md border border-[var(--border)]"
              placeholder="搜尋標題、摘要、標籤..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </label>

          {/* Filter */}
          <div className="flex items-center gap-2 md:justify-center">
            <span className="inline-flex items-center gap-1 text-sm text-[var(--gray-700)]">
              <Filter size={16} /> 狀態
            </span>
            <FilterPill active={filter === 'published'} onClick={() => setFilter('published')}>
              已發布
            </FilterPill>
            <FilterPill active={filter === 'drafts'} onClick={() => setFilter('drafts')}>
              草稿
            </FilterPill>
            <FilterPill active={filter === 'all'} onClick={() => setFilter('all')}>
              全部
            </FilterPill>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2 md:justify-end">
            <label className="text-sm text-[var(--gray-700)]">排序</label>
            <select
              className="border border-[var(--border)] rounded-md px-2 py-2"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="排序"
            >
              <option value="new">最新優先</option>
              <option value="old">最舊優先</option>
              <option value="title">標題 A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* List */}
      {list.length === 0 ? (
        <div className="card p-6 text-[var(--gray-600)]">目前沒有符合條件的文章。</div>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <li
              key={a.id}
              className="group border border-[var(--border)] rounded-lg overflow-hidden bg-white hover:border-[var(--evergreen)] transition-colors"
            >
              <div className="aspect-[16/9] bg-[var(--border)]">
                <img
                  src={a.coverUrl || 'https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/eef3798e-25b0-42b4-a7ec-119163f7c1cb.jpg'}
                  className="object-cover w-full h-full"
                  alt={a.title}
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-[var(--gray-900)] line-clamp-2">{a.title}</h3>
                  {!a.published && (
                    <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-800 text-xs shrink-0">
                      Draft
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm text-[var(--gray-700)] line-clamp-3">{a.excerpt}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--gray-600)]">
                  {a.category && <span className="px-2 py-0.5 rounded bg-[var(--pine)]/10 text-[var(--pine)]">{a.category}</span>}
                  {(a.tags || []).slice(0, 3).map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[var(--border)]">
                      <Tag size={12} /> {t}
                    </span>
                  ))}
                  <span className="ml-auto">{formatDate(a.createdAt)}</span>
                </div>
                <button
                  onClick={() => setPreviewId(a.id)}
                  className="btn-base btn-outline mt-3 inline-flex items-center gap-2"
                  aria-label={`預覽 ${a.title}`}
                >
                  <Eye size={16} />
                  預覽
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Preview Modal */}
      {preview && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`${preview.title} 預覽`}>
          <div className="absolute inset-0 bg-black/40" onClick={() => setPreviewId(null)} aria-hidden="true" />
          <div className="absolute inset-4 md:inset-10 bg-white rounded-lg shadow-soft overflow-hidden flex flex-col">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)]">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-[var(--gray-900)]">{preview.title}</h3>
                {!preview.published && (
                  <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-800 text-xs">Draft</span>
                )}
              </div>
              <button
                className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-[var(--border)]"
                onClick={() => setPreviewId(null)}
                aria-label="關閉預覽"
              >
                <X />
              </button>
            </div>
            <div className="relative w-full aspect-[16/9] bg-[var(--border)]">
              <img
                src={preview.coverUrl || 'https://pub-cdn.sider.ai/u/U0O9H1KVYKK/web-coder/68eb4a566b803a5b0fffece8/resource/cc16b550-f3fd-4031-a4e4-cdc893633131.jpg'}
                className="object-cover w-full h-full"
                alt={preview.title}
              />
            </div>
            <div className="p-4 overflow-y-auto">
              <div className="text-sm text-[var(--gray-600)] mb-3">
                {preview.author && <span className="mr-2">作者：{preview.author}</span>}
                <span>日期：{formatDate(preview.updatedAt || preview.createdAt)}</span>
              </div>
              <p className="text-[var(--gray-800)] whitespace-pre-wrap leading-7">{preview.body}</p>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}

/**
 * FilterPill
 * Purpose: Small pill button used for status filtering.
 */
function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: any
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full border text-sm ${
        active
          ? 'bg-[var(--pine)] text-white border-[var(--pine)]'
          : 'bg-white border-[var(--border)] text-[var(--gray-800)]'
      }`}
    >
      {children}
    </button>
  )
}
