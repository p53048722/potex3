/**
 * Admin page
 * Purpose: Simple password gate + CRUD forms for Announcements, FAQ, Symptoms, Doctors, Services, Articles.
 * Security: Local simple gate using fixed password; suitable for local use only.
 */
import { useEffect, useMemo, useState } from 'react'
import { useDataStore } from '../store/dataStore'
import type { AnnouncementItem, DoctorItem, FaqItem, ServiceItem, SymptomItem, ArticleItem } from '../types'
import { Upload, Download } from 'lucide-react'
import GistConfig from '../components/GistConfig'

const PASSWORD = 'Potex91273266!'

type TabKey = 'ann' | 'faq' | 'sym' | 'doc' | 'svc' | 'art' | 'io'

/**
 * Section
 * Purpose: Simple card section wrapper for admin panels.
 */
function Section({ title, children }: { title: string; children: any }) {
  return (
    <section className="card p-4">
      <h3 className="font-bold text-[var(--evergreen)] mb-2">{title}</h3>
      {children}
    </section>
  )
}

/**
 * AdminPage
 * Description: Render password gate and after auth, show CRUD tabs.
 */
export default function AdminPage() {
  const [authed, setAuthed] = useState(false)
  const [pwd, setPwd] = useState('')
  const [tab, setTab] = useState<TabKey>('ann')
  const [syncStatus, setSyncStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [syncMessage, setSyncMessage] = useState('')
  // 从数据仓库获取云端同步方法
  const { syncToCloud, syncFromCloud } = useDataStore()

  useEffect(() => {
    const ok = localStorage.getItem('adminAuthed') === '1'
    setAuthed(ok)
  }, [])

  /**
   * doLogin
   * Purpose: Simple password verification and localStorage flag.
   */
  function doLogin(e: React.FormEvent) {
    e.preventDefault()
    if (pwd === PASSWORD) {
      localStorage.setItem('adminAuthed', '1')
      setAuthed(true)
    } else {
      alert('密碼錯誤')
    }
  }

  /** logout - clear local auth flag */
  function logout() {
    localStorage.removeItem('adminAuthed')
    setAuthed(false)
  }

  if (!authed) {
    return (
      <main className="mx-auto w-full container-max px-4 mt-6">
        <h1 className="text-2xl font-bold text-[var(--evergreen)] mb-4">Admin 登入</h1>
        <form onSubmit={doLogin} className="card p-4 max-w-md">
          <label className="block text-sm mb-2">請輸入密碼</label>
          <input
            className="w-full rounded-md border border-[var(--border)] p-2"
            type="password"
            autoComplete="current-password"
            value={pwd}
            onChange={(e) => setPwd(e.target.value)}
            aria-label="管理密碼"
          />
          <button className="btn-base btn-primary mt-3 w-full" type="submit">登入</button>
        </form>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full container-max px-4 mt-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-[var(--evergreen)]">Admin 管理</h1>
        <div className="flex items-center gap-2">
          <CloudSyncButtons 
            syncStatus={syncStatus}
            syncMessage={syncMessage}
            onSyncToCloud={async () => {
              setSyncStatus('loading')
              setSyncMessage('正在上传到云端...')
              const result = await syncToCloud()
              setSyncStatus(result.success ? 'success' : 'error')
              setSyncMessage(result.message)
              setTimeout(() => setSyncStatus('idle'), 3000)
            }}
            onSyncFromCloud={async () => {
              setSyncStatus('loading')
              setSyncMessage('正在从云端下载...')
              const result = await syncFromCloud()
              setSyncStatus(result.success ? 'success' : 'error')
              setSyncMessage(result.message)
              setTimeout(() => setSyncStatus('idle'), 3000)
            }}
          />
          <button className="btn-base btn-outline" onClick={logout}>登出</button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        <TabButton active={tab === 'ann'} onClick={() => setTab('ann')}>公告</TabButton>
        <TabButton active={tab === 'faq'} onClick={() => setTab('faq')}>FAQ</TabButton>
        <TabButton active={tab === 'sym'} onClick={() => setTab('sym')}>病症</TabButton>
        <TabButton active={tab === 'doc'} onClick={() => setTab('doc')}>醫師</TabButton>
        <TabButton active={tab === 'svc'} onClick={() => setTab('svc')}>服務與收費</TabButton>
        <TabButton active={tab === 'art'} onClick={() => setTab('art')}>醫學資訊</TabButton>
        <TabButton active={tab === 'io'} onClick={() => setTab('io')}>匯入/匯出</TabButton>
      </div>

      {tab === 'ann' && <ManageAnnouncements />}
      {tab === 'faq' && <ManageFAQ />}
      {tab === 'sym' && <ManageSymptoms />}
      {tab === 'doc' && <ManageDoctors />}
      {tab === 'svc' && <ManageServices />}
      {tab === 'art' && <ManageArticles />}
      {tab === 'io' && <ManageIO />}
    </main>
  )
}

/**
 * TabButton
 * Purpose: Small tab-like button for Admin sections.
 */
function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: any }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-md border text-sm ${active ? 'bg-[var(--pine)] text-white border-[var(--pine)]' : 'border-[var(--border)] bg-white'}`}
    >
      {children}
    </button>
  )
}

/**
 * 云端同步按钮组件
 */
function CloudSyncButtons({ 
  syncStatus, 
  syncMessage, 
  onSyncToCloud, 
  onSyncFromCloud 
}: { 
  syncStatus: string
  syncMessage: string
  onSyncToCloud: () => void
  onSyncFromCloud: () => void
}) {
  return (
    <div className="flex items-center gap-2">
      {syncStatus !== 'idle' && (
        <div className={`px-3 py-1 rounded text-sm ${
          syncStatus === 'loading' ? 'bg-blue-100 text-blue-800' :
          syncStatus === 'success' ? 'bg-green-100 text-green-800' :
          'bg-red-100 text-red-800'
        }`}>
          {syncMessage}
        </div>
      )}
      <button
        onClick={onSyncToCloud}
        disabled={syncStatus === 'loading'}
        className="btn-base btn-outline inline-flex items-center gap-2 bg-transparent"
        title="上传数据到云端"
      >
        <Upload size={16} />
        上传到云端
      </button>
      <button
        onClick={onSyncFromCloud}
        disabled={syncStatus === 'loading'}
        className="btn-base btn-outline inline-flex items-center gap-2 bg-transparent"
        title="从云端下载数据"
      >
        <Download size={16} />
        从云端下载
      </button>
    </div>
  )
}

/* Announcements */
function ManageAnnouncements() {
  const { data, addAnnouncement, updateAnnouncement, deleteAnnouncement, syncToCloud, syncFromCloud, checkCloudStatus } = useDataStore()
  const empty: AnnouncementItem = useMemo(() => ({
    id: `a${Math.random().toString(36).slice(2, 8)}`,
    title: '',
    content: '',
    pinned: false,
    expiresAt: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }), [])
  const [draft, setDraft] = useState<AnnouncementItem>(empty)

  /** submit - create announcement */
  async function submit(e: React.FormEvent) {
    e.preventDefault()
    addAnnouncement({ ...draft, id: `a${Math.random().toString(36).slice(2, 8)}` })
    setDraft({
      ...empty,
      id: `a${Math.random().toString(36).slice(2, 8)}`
    })
    // 自动同步到云端
    await syncToCloud()
  }

  return (
    <div className="grid gap-4">
      <Section title="新增公告">
        <form onSubmit={submit} className="grid md:grid-cols-2 gap-3">
          <div className="md:col-span-2">
            <label className="text-sm">標題</label>
            <input className="w-full border border-[var(--border)] rounded-md p-2" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
          </div>
          <div className="md:col-span-2">
            <label className="text-sm">內容</label>
            <textarea className="w-full border border-[var(--border)] rounded-md p-2 min-h-[120px]" value={draft.content} onChange={(e) => setDraft({ ...draft, content: e.target.value })} />
          </div>
          <div>
            <label className="text-sm">到期日（可空）</label>
            <input className="w-full border border-[var(--border)] rounded-md p-2" type="date"
              value={draft.expiresAt ? draft.expiresAt.slice(0, 10) : ''} onChange={(e) => setDraft({ ...draft, expiresAt: e.target.value ? new Date(e.target.value).toISOString() : null })} />
          </div>
          <div className="flex items-center gap-2">
            <input id="pinned" type="checkbox" checked={draft.pinned} onChange={(e) => setDraft({ ...draft, pinned: e.target.checked })} />
            <label htmlFor="pinned" className="text-sm">置頂</label>
          </div>
          <div className="md:col-span-2">
            <button className="btn-base btn-primary">新增</button>
          </div>
        </form>
      </Section>

      <Section title="公告列表">
        <ul className="grid gap-3">
          {data.announcements.map((a) => (
            <li key={a.id} className="p-3 rounded-md border border-[var(--border)] bg-white">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <input
                    className="w-full font-semibold mb-1"
                    value={a.title}
                    onChange={(e) => updateAnnouncement({ ...a, title: e.target.value, updatedAt: new Date().toISOString() })}
                  />
                  <textarea
                    className="w-full text-sm mb-1"
                    value={a.content}
                    onChange={(e) => updateAnnouncement({ ...a, content: e.target.value, updatedAt: new Date().toISOString() })}
                  />
                  <div className="text-xs text-[var(--gray-600)]">
                    {a.expiresAt ? `到期：${new Date(a.expiresAt).toLocaleDateString()}` : '無到期'}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs inline-flex items-center gap-1">
                    <input
                      type="checkbox"
                      checked={a.pinned}
                      onChange={(e) => updateAnnouncement({ ...a, pinned: e.target.checked, updatedAt: new Date().toISOString() })}
                    />
                    置頂
                  </label>
                  <input
                    type="date"
                    value={a.expiresAt ? a.expiresAt.slice(0, 10) : ''}
                    onChange={(e) => updateAnnouncement({ ...a, expiresAt: e.target.value ? new Date(e.target.value).toISOString() : null, updatedAt: new Date().toISOString() })}
                  />
                  <button className="btn-base btn-outline" onClick={() => deleteAnnouncement(a.id)}>刪除</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

/* FAQ */
function ManageFAQ() {
  const { data, addFaq, updateFaq, deleteFaq } = useDataStore()
  const [q, setQ] = useState('')
  const [a, setA] = useState('')
  const [cat, setCat] = useState('一般')

  /** submit - create FAQ */
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const item: FaqItem = { id: `f${Math.random().toString(36).slice(2, 8)}`, question: q, answer: a, category: cat }
    addFaq(item)
    setQ(''); setA('')
  }

  return (
    <div className="grid gap-4">
      <Section title="新增 FAQ">
        <form onSubmit={submit} className="grid gap-3">
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="問題" value={q} onChange={(e) => setQ(e.target.value)} />
          <textarea className="border border-[var(--border)] rounded-md p-2 min-h-[100px]" placeholder="回答" value={a} onChange={(e) => setA(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="分類" value={cat} onChange={(e) => setCat(e.target.value)} />
          <button className="btn-base btn-primary w-fit">新增</button>
        </form>
      </Section>

      <Section title="FAQ 列表">
        <ul className="grid gap-3">
          {data.faq.map((f) => (
            <li key={f.id} className="p-3 rounded-md border border-[var(--border)] bg-white grid gap-2">
              <input className="font-semibold" value={f.question} onChange={(e) => updateFaq({ ...f, question: e.target.value })} />
              <textarea value={f.answer} onChange={(e) => updateFaq({ ...f, answer: e.target.value })} />
              <input value={f.category} onChange={(e) => updateFaq({ ...f, category: e.target.value })} />
              <button className="btn-base btn-outline w-fit" onClick={() => deleteFaq(f.id)}>刪除</button>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

/* Symptoms */
function ManageSymptoms() {
  const { data, addSymptom, updateSymptom, deleteSymptom } = useDataStore()
  const [name, setName] = useState('')
  const [brief, setBrief] = useState('')
  const [tags, setTags] = useState('')
  const [body, setBody] = useState('')

  /** submit - create Symptom */
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const item: SymptomItem = {
      id: `sym${Math.random().toString(36).slice(2, 8)}`,
      name, brief, tags: tags.split(',').map((t) => t.trim()).filter(Boolean), body,
    }
    addSymptom(item)
    setName(''); setBrief(''); setTags(''); setBody('')
  }

  return (
    <div className="grid gap-4">
      <Section title="新增病症">
        <form onSubmit={submit} className="grid gap-3">
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="名稱" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="摘要" value={brief} onChange={(e) => setBrief(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="標籤（以逗號分隔）" value={tags} onChange={(e) => setTags(e.target.value)} />
          <textarea className="border border-[var(--border)] rounded-md p-2 min-h-[100px]" placeholder="說明" value={body} onChange={(e) => setBody(e.target.value)} />
          <button className="btn-base btn-primary w-fit">新增</button>
        </form>
      </Section>

      <Section title="病症列表">
        <ul className="grid gap-3">
          {data.symptoms.map((s) => (
            <li key={s.id} className="p-3 rounded-md border border-[var(--border)] bg-white grid gap-2">
              <input className="font-semibold" value={s.name} onChange={(e) => updateSymptom({ ...s, name: e.target.value })} />
              <input value={s.brief} onChange={(e) => updateSymptom({ ...s, brief: e.target.value })} />
              <input value={s.tags.join(', ')} onChange={(e) => updateSymptom({ ...s, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })} />
              <textarea value={s.body} onChange={(e) => updateSymptom({ ...s, body: e.target.value })} />
              <button className="btn-base btn-outline w-fit" onClick={() => deleteSymptom(s.id)}>刪除</button>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

/* Doctors */
function ManageDoctors() {
  const { data, addDoctor, updateDoctor, deleteDoctor } = useDataStore()
  const [name, setName] = useState('')
  const [degrees, setDegrees] = useState('')
  const [qualification, setQualification] = useState('')
  const [dutyDays, setDutyDays] = useState('')
  const [photoUrl, setPhotoUrl] = useState('')

  /** submit - create Doctor */
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const item: DoctorItem = {
      id: `d${Math.random().toString(36).slice(2, 8)}`,
      name,
      degrees: degrees.split('；').map((t) => t.trim()).filter(Boolean),
      qualification,
      dutyDays: dutyDays.split('、').map((t) => t.trim()).filter(Boolean),
      photoUrl: photoUrl || undefined,
    }
    addDoctor(item)
    setName(''); setDegrees(''); setQualification(''); setDutyDays(''); setPhotoUrl('')
  }

  return (
    <div className="grid gap-4">
      <Section title="新增醫師">
        <form onSubmit={submit} className="grid gap-3">
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="姓名（含頭銜）" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="學歷（以「；」分隔）" value={degrees} onChange={(e) => setDegrees(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="資格" value={qualification} onChange={(e) => setQualification(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="應診日（Mon、Tue... 以「、」分隔）" value={dutyDays} onChange={(e) => setDutyDays(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="照片 URL（可空）" value={photoUrl} onChange={(e) => setPhotoUrl(e.target.value)} />
          <button className="btn-base btn-primary w-fit">新增</button>
        </form>
      </Section>

      <Section title="醫師列表">
        <ul className="grid gap-3">
          {data.doctors.map((d) => (
            <li key={d.id} className="p-3 rounded-md border border-[var(--border)] bg-white grid gap-2">
              <input className="font-semibold" value={d.name} onChange={(e) => updateDoctor({ ...d, name: e.target.value })} />
              <input value={d.degrees.join('；')} onChange={(e) => updateDoctor({ ...d, degrees: e.target.value.split('；').map((t) => t.trim()).filter(Boolean) })} />
              <input value={d.qualification} onChange={(e) => updateDoctor({ ...d, qualification: e.target.value })} />
              <input value={d.dutyDays.join('、')} onChange={(e) => updateDoctor({ ...d, dutyDays: e.target.value.split('、').map((t) => t.trim()).filter(Boolean) })} />
              <input value={d.photoUrl || ''} onChange={(e) => updateDoctor({ ...d, photoUrl: e.target.value })} />
              <button className="btn-base btn-outline w-fit" onClick={() => deleteDoctor(d.id)}>刪除</button>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

/* Services */
function ManageServices() {
  const { data, addService, updateService, deleteService } = useDataStore()
  const [name, setName] = useState('')
  const [priceText, setPriceText] = useState('')
  const [category, setCategory] = useState('')

  /** submit - create Service */
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const s: ServiceItem = { id: `s${Math.random().toString(36).slice(2, 8)}`, name, priceText, category }
    addService(s)
    setName(''); setPriceText(''); setCategory('')
  }

  return (
    <div className="grid gap-4">
      <Section title="新增服務">
        <form onSubmit={submit} className="grid gap-3">
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="項目名稱" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="價格文字" value={priceText} onChange={(e) => setPriceText(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="分類" value={category} onChange={(e) => setCategory(e.target.value)} />
          <button className="btn-base btn-primary w-fit">新增</button>
        </form>
      </Section>

      <Section title="服務列表">
        <ul className="grid gap-3">
          {data.services.map((s) => (
            <li key={s.id} className="p-3 rounded-md border border-[var(--border)] bg-white grid gap-2">
              <input className="font-semibold" value={s.name} onChange={(e) => updateService({ ...s, name: e.target.value })} />
              <input value={s.priceText} onChange={(e) => updateService({ ...s, priceText: e.target.value })} />
              <input value={s.category} onChange={(e) => updateService({ ...s, category: e.target.value })} />
              <button className="btn-base btn-outline w-fit" onClick={() => deleteService(s.id)}>刪除</button>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

/* Articles */
function ManageArticles() {
  const { data, addArticle, updateArticle, deleteArticle } = useDataStore()

  // Local draft for creating new article
  const [title, setTitle] = useState('')
  const [excerpt, setExcerpt] = useState('')
  const [category, setCategory] = useState('')
  const [tags, setTags] = useState('')
  const [coverUrl, setCoverUrl] = useState('')
  const [author, setAuthor] = useState('')
  const [body, setBody] = useState('')
  const [published, setPublished] = useState(true)

  /**
   * submit
   * Purpose: Create an article item with timestamps.
   */
  function submit(e: React.FormEvent) {
    e.preventDefault()
    const now = new Date().toISOString()
    const item: ArticleItem = {
      id: `art${Math.random().toString(36).slice(2, 8)}`,
      title,
      excerpt,
      body,
      coverUrl: coverUrl || undefined,
      category: category || undefined,
      tags: tags.split(',').map((t) => t.trim()).filter(Boolean),
      author: author || undefined,
      published,
      createdAt: now,
      updatedAt: now,
    }
    addArticle(item)
    // reset draft
    setTitle(''); setExcerpt(''); setCategory(''); setTags(''); setCoverUrl(''); setAuthor(''); setBody(''); setPublished(true)
  }

  const list = data.articles || []

  return (
    <div className="grid gap-4">
      <Section title="新增醫學資訊">
        <form onSubmit={submit} className="grid gap-3">
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="標題" value={title} onChange={(e) => setTitle(e.target.value)} />
          <textarea className="border border-[var(--border)] rounded-md p-2 min-h-[80px]" placeholder="摘要（列表顯示用）" value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="分類（可空）" value={category} onChange={(e) => setCategory(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="標籤（以逗號分隔，可空）" value={tags} onChange={(e) => setTags(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="封面圖 URL（可空）" value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} />
          <input className="border border-[var(--border)] rounded-md p-2" placeholder="作者（可空）" value={author} onChange={(e) => setAuthor(e.target.value)} />
          <textarea className="border border-[var(--border)] rounded-md p-2 min-h-[160px]" placeholder="內文（支援長文）" value={body} onChange={(e) => setBody(e.target.value)} />
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={published} onChange={(e) => setPublished(e.target.checked)} />
            發布
          </label>
          <button className="btn-base btn-primary w-fit">新增</button>
        </form>
      </Section>

      <Section title="醫學資訊列表">
        <ul className="grid gap-3">
          {list.map((a: ArticleItem) => (
            <li key={a.id} className="p-3 rounded-md border border-[var(--border)] bg-white grid gap-2">
              <div className="grid md:grid-cols-2 gap-2">
                <div className="grid gap-2">
                  <input className="font-semibold" value={a.title} onChange={(e) => updateArticle({ ...a, title: e.target.value, updatedAt: new Date().toISOString() })} />
                  <textarea className="text-sm min-h-[60px]" value={a.excerpt} onChange={(e) => updateArticle({ ...a, excerpt: e.target.value, updatedAt: new Date().toISOString() })} />
                  <input className="text-sm" placeholder="分類" value={a.category || ''} onChange={(e) => updateArticle({ ...a, category: e.target.value, updatedAt: new Date().toISOString() })} />
                  <input className="text-sm" placeholder="標籤" value={(a.tags || []).join(', ')} onChange={(e) => updateArticle({ ...a, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean), updatedAt: new Date().toISOString() })} />
                  <input className="text-sm" placeholder="封面圖 URL" value={a.coverUrl || ''} onChange={(e) => updateArticle({ ...a, coverUrl: e.target.value, updatedAt: new Date().toISOString() })} />
                  <input className="text-sm" placeholder="作者" value={a.author || ''} onChange={(e) => updateArticle({ ...a, author: e.target.value, updatedAt: new Date().toISOString() })} />
                  <label className="text-xs inline-flex items-center gap-1">
                    <input type="checkbox" checked={!!a.published} onChange={(e) => updateArticle({ ...a, published: e.target.checked, updatedAt: new Date().toISOString() })} />
                    發布
                  </label>
                  <div className="text-xs text-[var(--gray-600)]">
                    建立：{a.createdAt ? new Date(a.createdAt).toLocaleString() : '—'}；更新：{a.updatedAt ? new Date(a.updatedAt).toLocaleString() : '—'}
                  </div>
                </div>
                <div className="grid gap-2">
                  <label className="text-xs text-[var(--gray-700)]">內文</label>
                  <textarea className="text-sm min-h-[160px]" value={a.body} onChange={(e) => updateArticle({ ...a, body: e.target.value, updatedAt: new Date().toISOString() })} />
                  <button className="btn-base btn-outline w-fit" onClick={() => deleteArticle(a.id)}>刪除</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}

/* Import/Export */
function ManageIO() {
  const { exportJson, importJson } = useDataStore()
  const [text, setText] = useState('')
  return (
    <div className="grid gap-4">
      <Section title="雲端同步設定">
        <GistConfig />
      </Section>

      <Section title="匯出 JSON">
        <button className="btn-base btn-outline" onClick={() => setText(exportJson())}>產生 JSON</button>
        <textarea className="mt-2 w-full min-h-[200px] border border-[var(--border)] rounded-md p-2" value={text} onChange={(e) => setText(e.target.value)} />
      </Section>

      <Section title="匯入 JSON">
        <textarea className="w-full min-h-[200px] border border-[var(--border)] rounded-md p-2" placeholder="貼上 JSON" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn-base btn-primary mt-2" onClick={() => importJson(text)}>匯入</button>
      </Section>
    </div>
  )
}
