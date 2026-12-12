import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

export default function Announcements() {
  return <div className="space-y-5">
    <PageHeader eyebrow="From kingdom leadership" title="Announcements" subtitle="Important Kingdom 167 notices belong here. Check event pages for their latest schedules and confirmed details." art="./assets/hero-news.webp" alt="Kingdom chronicle" />
    <Panel glow>
      <div className="eyebrow">Noticeboard</div>
      <h2 className="mt-2 font-display text-xl font-bold text-parchment">No notices published yet</h2>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-parchment/60">This board is ready for dated leadership updates, event changes, and kingdom-wide reminders. Notices will appear here once a publishing source is connected.</p>
      <div className="mt-5 flex flex-wrap gap-3"><a href="/events" className="btn-secondary">View events</a><a href="/news" className="btn-secondary">Read kingdom news</a></div>
    </Panel>
  </div>
}
