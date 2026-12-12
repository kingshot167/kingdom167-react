import { useMemo, useState } from 'react'
import { useSiteData } from '../context/SiteDataContext'
import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

export default function Directory() {
  const { data } = useSiteData()
  const [query, setQuery] = useState('')
  const alliances = data?.alliances || []
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    return q ? alliances.filter((a) => `${a.tag} ${a.name} ${a.leader}`.toLowerCase().includes(q)) : alliances
  }, [alliances, query])

  return (
    <div className="space-y-5">
      <PageHeader eyebrow="Kingdom 167 · Five banners" title="Kingdom Directory" subtitle="Find an alliance and see its public profile. Player lookup will be added when a member directory and privacy controls are available." art="./assets/hero-council.webp" alt="Kingdom alliance banners" />
      <Panel>
        <label className="block text-[10px] font-bold uppercase tracking-[.16em] text-parchment/50" htmlFor="alliance-search">Search alliances</label>
        <input id="alliance-search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Alliance tag, name, or leader" className="mt-2 w-full rounded-xl border border-gold/15 bg-ink/70 px-3 py-2.5 text-sm text-parchment outline-none focus:border-gold/50 sm:max-w-lg" />
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {matches.map((a) => <a key={a.slug} href="/alliances" className="rounded-xl border border-gold/15 bg-white/[.03] p-4 transition hover:border-gold/40 hover:bg-white/[.06]"><div className="flex items-center justify-between gap-3"><h2 className="font-display text-lg font-bold text-parchment">{a.tag} {a.name}</h2><span className="text-xs text-gold/70">#{a.rank}</span></div><p className="mt-2 text-sm text-parchment/55">Leader: {a.leader} · {a.members} members</p><p className="mt-2 text-xs text-gold">View alliance profiles →</p></a>)}
          {matches.length === 0 && <p className="py-6 text-sm text-parchment/50">No alliances match “{query}”.</p>}
        </div>
      </Panel>
      <p className="text-xs leading-relaxed text-parchment/40">This page searches alliance profiles only. It does not publish player IDs or private member information.</p>
    </div>
  )
}
