import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft, ArrowUpRight, Briefcase, Check, Inbox, LayoutDashboard,
  LogOut, Mail, Newspaper, Pencil, Phone, Plus, Trash2, X,
} from 'lucide-react'
import { api, clearToken, getToken, setToken } from './api'
import './styles.css'

function parseRoute(hash) {
  const h = hash || '#/'
  if (h === '#/login') return { name: 'login' }
  if (h === '#/actualites') return { name: 'articles' }
  if (h === '#/actualites/nouveau') return { name: 'article-new' }
  if (h.startsWith('#/actualites/')) return { name: 'article-edit', slug: decodeURIComponent(h.replace('#/actualites/', '')) }
  if (h === '#/offres') return { name: 'jobs' }
  if (h === '#/offres/nouveau') return { name: 'job-new' }
  if (h.startsWith('#/offres/')) return { name: 'job-edit', id: h.replace('#/offres/', '') }
  if (h === '#/messages') return { name: 'messages' }
  return { name: 'home' }
}

const SECTIONS = [
  { key: 'home', href: '#/', label: 'Tableau de bord', icon: LayoutDashboard, match: (r) => r.name === 'home' },
  { key: 'articles', href: '#/actualites', label: 'Actualités', icon: Newspaper, match: (r) => r.name.startsWith('article') },
  { key: 'jobs', href: '#/offres', label: 'Offres d’emploi', icon: Briefcase, match: (r) => r.name.startsWith('job') },
  { key: 'messages', href: '#/messages', label: 'Messages reçus', icon: Inbox, match: (r) => r.name === 'messages' },
]

function Sidebar({ route, user, onLogout }) {
  return <aside className="dash-sidebar">
    <div className="dash-brand"><span className="brand-mark">P</span><span><strong>PLS</strong><small>TABLEAU DE BORD</small></span></div>
    <nav className="dash-nav">
      {SECTIONS.map((s) => <a key={s.key} href={s.href} className={s.match(route) ? 'active' : ''}><s.icon size={17} />{s.label}</a>)}
    </nav>
    <div className="dash-user">
      <div className="dash-user-name">{user ? user.username : ''}</div>
      <button type="button" onClick={onLogout}><LogOut size={15} /> Déconnexion</button>
    </div>
  </aside>
}

function LoginPage({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await api.login(username, password)
      setToken(data.token)
      onLogin({ username: data.username, email: data.email, is_staff: data.is_staff })
      window.location.hash = '#/'
    } catch {
      setError('Identifiants incorrects.')
    } finally {
      setLoading(false)
    }
  }

  return <div className="login-shell">
    <form className="login-card" onSubmit={submit}>
      <div className="dash-brand login-brand"><span className="brand-mark">P</span><span><strong>PLS</strong><small>POWER & LIQUIDS STORAGE</small></span></div>
      <p className="eyebrow"><span /> Espace administration</p>
      <h1>Tableau de <em>bord.</em></h1>
      <label>IDENTIFIANT<input value={username} onChange={(e) => setUsername(e.target.value)} autoFocus required /></label>
      <label>MOT DE PASSE<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></label>
      {error ? <p className="login-error">{error}</p> : null}
      <button className="button button-primary" type="submit" disabled={loading}>{loading ? 'Connexion…' : 'Se connecter'} <ArrowUpRight size={17} /></button>
    </form>
  </div>
}

function StatCard({ label, value }) {
  return <div className="stat-card"><div className="stat-value">{value}</div><div className="stat-label">{label}</div></div>
}

function DashboardHome() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([api.listArticles(), api.listJobs(), api.listSubmissions()])
      .then(([articles, jobs, submissions]) => setStats({
        articles: articles.length,
        published: articles.filter((a) => a.is_published).length,
        jobs: jobs.filter((j) => j.is_active).length,
        newSubmissions: submissions.filter((s) => s.status === 'nouveau').length,
      }))
      .catch((err) => setError(err.message))
  }, [])

  return <div>
    <div className="dash-topbar"><div><p className="eyebrow"><span /> Vue d’ensemble</p><h1>Tableau de <em>bord.</em></h1></div></div>
    {error ? <p className="dash-error">{error}</p> : null}
    {stats ? <div className="stat-grid">
      <StatCard label="Actualités publiées" value={`${stats.published} / ${stats.articles}`} />
      <StatCard label="Offres d’emploi actives" value={stats.jobs} />
      <StatCard label="Messages non traités" value={stats.newSubmissions} />
    </div> : <p className="dash-loading">Chargement…</p>}
    <div className="dash-quicklinks">
      <a className="career-link-card" href="#/actualites/nouveau"><div className="career-link-icon"><Newspaper size={20} /></div><div><strong>Publier une actualité</strong><span>Ajoutez un nouvel article à la page Actualités du site.</span></div><ArrowUpRight size={18} /></a>
      <a className="career-link-card" href="#/offres/nouveau"><div className="career-link-icon"><Briefcase size={20} /></div><div><strong>Ajouter une offre d’emploi</strong><span>Publiez un poste sur la page Carrière du site.</span></div><ArrowUpRight size={18} /></a>
      <a className="career-link-card" href="#/messages"><div className="career-link-icon"><Inbox size={20} /></div><div><strong>Voir les messages</strong><span>Consultez les demandes de devis et candidatures reçues.</span></div><ArrowUpRight size={18} /></a>
    </div>
  </div>
}

function ArticlesPage() {
  const [articles, setArticles] = useState(null)
  const [error, setError] = useState('')

  function load() { api.listArticles().then(setArticles).catch((err) => setError(err.message)) }
  useEffect(load, [])

  async function remove(slug) {
    if (!window.confirm('Supprimer définitivement cette actualité ?')) return
    try { await api.deleteArticle(slug); load() } catch (err) { setError(err.message) }
  }

  return <div>
    <div className="dash-topbar">
      <div><p className="eyebrow"><span /> Contenu du site</p><h1>Actualités.</h1></div>
      <a className="button button-primary" href="#/actualites/nouveau"><Plus size={16} /> Nouvelle actualité</a>
    </div>
    {error ? <p className="dash-error">{error}</p> : null}
    {!articles ? <p className="dash-loading">Chargement…</p> : articles.length === 0 ? <p className="dash-empty">Aucune actualité pour l’instant.</p> : <div className="dash-table">
      <div className="dash-table-head"><span>Titre</span><span>Catégorie</span><span>Date</span><span>Statut</span><span /></div>
      {articles.map((a) => <div className="dash-table-row" key={a.slug}>
        <span className="dash-table-title">{a.title}</span>
        <span>{a.meta}</span>
        <span>{a.published_at}</span>
        <span><span className={a.is_published ? 'status-badge status-ok' : 'status-badge status-off'}>{a.is_published ? 'Publié' : 'Brouillon'}</span></span>
        <span className="dash-table-actions">
          <a href={`#/actualites/${a.slug}`} aria-label="Modifier"><Pencil size={15} /></a>
          <button type="button" onClick={() => remove(a.slug)} aria-label="Supprimer"><Trash2 size={15} /></button>
        </span>
      </div>)}
    </div>}
  </div>
}

function ArticleForm({ slug }) {
  const isEdit = Boolean(slug)
  const [form, setForm] = useState({ title: '', meta: '', excerpt: '', image: '', published_at: new Date().toISOString().slice(0, 10), body: '', is_published: true })
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    api.getArticle(slug).then((a) => setForm({ ...a, body: a.body.join('\n\n') })).catch((err) => setError(err.message)).finally(() => setLoading(false))
  }, [slug])

  function set(field) { return (e) => setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }) }

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (isEdit) await api.updateArticle(slug, form)
      else await api.createArticle(form)
      window.location.hash = '#/actualites'
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function remove() {
    if (!window.confirm('Supprimer définitivement cette actualité ?')) return
    await api.deleteArticle(slug)
    window.location.hash = '#/actualites'
  }

  if (loading) return <p className="dash-loading">Chargement…</p>

  return <div>
    <a className="dash-back" href="#/actualites"><ArrowLeft size={15} /> Retour aux actualités</a>
    <div className="dash-topbar"><div><p className="eyebrow"><span /> {isEdit ? 'Modifier' : 'Nouvelle'}</p><h1>{isEdit ? 'Modifier l’actualité.' : 'Nouvelle actualité.'}</h1></div></div>
    {error ? <p className="dash-error">{error}</p> : null}
    <form className="dash-form" onSubmit={submit}>
      <label className="full">TITRE *<input value={form.title} onChange={set('title')} required /></label>
      <label>CATÉGORIE / MÉTA *<input value={form.meta} onChange={set('meta')} placeholder="Janvier 2025 · Sécurité" required /></label>
      <label>DATE DE PUBLICATION *<input type="date" value={form.published_at} onChange={set('published_at')} required /></label>
      <label className="full">EXTRAIT *<textarea className="short" value={form.excerpt} onChange={set('excerpt')} required /></label>
      <label className="full">IMAGE (URL)<input value={form.image} onChange={set('image')} placeholder="https://…" /></label>
      {form.image ? <div className="full image-preview" style={{ backgroundImage: `url("${form.image}")` }} /> : null}
      <label className="full">CORPS DE L’ARTICLE * <span>(un paragraphe par bloc, séparé par une ligne vide)</span><textarea className="tall" value={form.body} onChange={set('body')} required /></label>
      <label className="checkbox-field full"><input type="checkbox" checked={form.is_published} onChange={set('is_published')} /> Publié sur le site</label>
      <div className="full dash-form-actions">
        <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'} <Check size={16} /></button>
        {isEdit ? <button className="button-ghost-danger" type="button" onClick={remove}><Trash2 size={15} /> Supprimer</button> : null}
      </div>
    </form>
  </div>
}

function JobsPage() {
  const [jobs, setJobs] = useState(null)
  const [error, setError] = useState('')

  function load() { api.listJobs().then(setJobs).catch((err) => setError(err.message)) }
  useEffect(load, [])

  async function remove(id) {
    if (!window.confirm('Supprimer définitivement cette offre ?')) return
    try { await api.deleteJob(id); load() } catch (err) { setError(err.message) }
  }

  return <div>
    <div className="dash-topbar">
      <div><p className="eyebrow"><span /> Contenu du site</p><h1>Offres d’emploi.</h1></div>
      <a className="button button-primary" href="#/offres/nouveau"><Plus size={16} /> Nouvelle offre</a>
    </div>
    {error ? <p className="dash-error">{error}</p> : null}
    {!jobs ? <p className="dash-loading">Chargement…</p> : jobs.length === 0 ? <p className="dash-empty">Aucune offre pour l’instant.</p> : <div className="dash-table">
      <div className="dash-table-head"><span>Poste</span><span>Type</span><span>Lieu</span><span>Statut</span><span /></div>
      {jobs.map((j) => <div className="dash-table-row" key={j.id}>
        <span className="dash-table-title">{j.title}</span>
        <span>{j.job_type}</span>
        <span>{j.location}</span>
        <span><span className={j.is_active ? 'status-badge status-ok' : 'status-badge status-off'}>{j.is_active ? 'Actif' : 'Inactif'}</span></span>
        <span className="dash-table-actions">
          <a href={`#/offres/${j.id}`} aria-label="Modifier"><Pencil size={15} /></a>
          <button type="button" onClick={() => remove(j.id)} aria-label="Supprimer"><Trash2 size={15} /></button>
        </span>
      </div>)}
    </div>}
  </div>
}

function JobForm({ id }) {
  const isEdit = Boolean(id)
  const [form, setForm] = useState({ title: '', job_type: 'CDI · Temps plein', location: 'Lomé, Togo', description: '', is_active: true })
  const [loading, setLoading] = useState(isEdit)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isEdit) return
    api.getJob(id).then(setForm).catch((err) => setError(err.message)).finally(() => setLoading(false))
  }, [id])

  function set(field) { return (e) => setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }) }

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      if (isEdit) await api.updateJob(id, form)
      else await api.createJob(form)
      window.location.hash = '#/offres'
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function remove() {
    if (!window.confirm('Supprimer définitivement cette offre ?')) return
    await api.deleteJob(id)
    window.location.hash = '#/offres'
  }

  if (loading) return <p className="dash-loading">Chargement…</p>

  return <div>
    <a className="dash-back" href="#/offres"><ArrowLeft size={15} /> Retour aux offres</a>
    <div className="dash-topbar"><div><p className="eyebrow"><span /> {isEdit ? 'Modifier' : 'Nouvelle'}</p><h1>{isEdit ? 'Modifier l’offre.' : 'Nouvelle offre d’emploi.'}</h1></div></div>
    {error ? <p className="dash-error">{error}</p> : null}
    <form className="dash-form" onSubmit={submit}>
      <label className="full">INTITULÉ DU POSTE *<input value={form.title} onChange={set('title')} required /></label>
      <label>TYPE DE CONTRAT *<input value={form.job_type} onChange={set('job_type')} required /></label>
      <label>LIEU *<input value={form.location} onChange={set('location')} required /></label>
      <label className="full">DESCRIPTION *<textarea className="tall" value={form.description} onChange={set('description')} required /></label>
      <label className="checkbox-field full"><input type="checkbox" checked={form.is_active} onChange={set('is_active')} /> Offre active sur le site</label>
      <div className="full dash-form-actions">
        <button className="button button-primary" type="submit" disabled={saving}>{saving ? 'Enregistrement…' : 'Enregistrer'} <Check size={16} /></button>
        {isEdit ? <button className="button-ghost-danger" type="button" onClick={remove}><Trash2 size={15} /> Supprimer</button> : null}
      </div>
    </form>
  </div>
}

const KIND_LABELS = { devis: 'Devis', candidature_offre: 'Candidature — offre', candidature_spontanee: 'Candidature spontanée' }

function MessagesPage() {
  const [items, setItems] = useState(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('tous')

  function load() { api.listSubmissions().then(setItems).catch((err) => setError(err.message)) }
  useEffect(load, [])

  async function toggleStatus(item) {
    const status = item.status === 'nouveau' ? 'traite' : 'nouveau'
    setItems(items.map((i) => (i.id === item.id ? { ...i, status } : i)))
    try { await api.updateSubmission(item.id, { status }) } catch (err) { setError(err.message); load() }
  }

  async function remove(id) {
    if (!window.confirm('Supprimer ce message ?')) return
    try { await api.deleteSubmission(id); load() } catch (err) { setError(err.message) }
  }

  const visible = items ? items.filter((i) => filter === 'tous' || i.status === filter) : []

  return <div>
    <div className="dash-topbar"><div><p className="eyebrow"><span /> Formulaires du site</p><h1>Messages reçus.</h1></div></div>
    {error ? <p className="dash-error">{error}</p> : null}
    <div className="cat-filters dash-filters">
      <button type="button" className={filter === 'tous' ? 'cat-btn active' : 'cat-btn'} onClick={() => setFilter('tous')}>Tous</button>
      <button type="button" className={filter === 'nouveau' ? 'cat-btn active' : 'cat-btn'} onClick={() => setFilter('nouveau')}>Nouveaux</button>
      <button type="button" className={filter === 'traite' ? 'cat-btn active' : 'cat-btn'} onClick={() => setFilter('traite')}>Traités</button>
    </div>
    {!items ? <p className="dash-loading">Chargement…</p> : visible.length === 0 ? <p className="dash-empty">Aucun message ici.</p> : <div className="message-list">
      {visible.map((m) => <div className="message-card" key={m.id}>
        <div className="message-head">
          <div>
            <span className="tag tag-blue">{KIND_LABELS[m.kind] || m.kind}</span>
            <span className={m.status === 'nouveau' ? 'status-badge status-ok' : 'status-badge status-off'}>{m.status === 'nouveau' ? 'Nouveau' : 'Traité'}</span>
          </div>
          <span className="message-date">{new Date(m.created_at).toLocaleString('fr-FR')}</span>
        </div>
        <h3>{m.name}</h3>
        <div className="message-contact"><a href={`mailto:${m.email}`}><Mail size={14} /> {m.email}</a>{m.phone ? <span><Phone size={14} /> {m.phone}</span> : null}</div>
        {m.message ? <p className="message-body">{m.message}</p> : null}
        {m.extra && Object.keys(m.extra).length > 0 ? <div className="message-extra">{Object.entries(m.extra).map(([k, v]) => <span key={k}><strong>{k}</strong> {String(v)}</span>)}</div> : null}
        <div className="message-actions">
          <button type="button" className="button-ghost" onClick={() => toggleStatus(m)}>{m.status === 'nouveau' ? 'Marquer traité' : 'Marquer nouveau'}</button>
          <button type="button" className="button-ghost-danger" onClick={() => remove(m.id)}><Trash2 size={14} /> Supprimer</button>
        </div>
      </div>)}
    </div>}
  </div>
}

function App() {
  const [route, setRoute] = useState(parseRoute(window.location.hash))
  const [user, setUser] = useState(null)
  const [checked, setChecked] = useState(false)

  useEffect(() => {
    const onHashChange = () => { setRoute(parseRoute(window.location.hash)); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (!getToken()) { setChecked(true); return }
    api.me().then(setUser).catch(() => {}).finally(() => setChecked(true))
  }, [])

  function logout() { clearToken(); setUser(null); window.location.hash = '#/login' }

  if (!checked) return null

  if (!getToken() || !user) {
    if (route.name !== 'login') { window.location.hash = '#/login'; return null }
    return <LoginPage onLogin={setUser} />
  }
  if (route.name === 'login') { window.location.hash = '#/'; return null }

  const page = route.name === 'articles' ? <ArticlesPage />
    : route.name === 'article-new' ? <ArticleForm />
    : route.name === 'article-edit' ? <ArticleForm slug={route.slug} />
    : route.name === 'jobs' ? <JobsPage />
    : route.name === 'job-new' ? <JobForm />
    : route.name === 'job-edit' ? <JobForm id={route.id} />
    : route.name === 'messages' ? <MessagesPage />
    : <DashboardHome />

  return <div className="dash-shell">
    <Sidebar route={route} user={user} onLogout={logout} />
    <main className="dash-main">{page}</main>
  </div>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)
