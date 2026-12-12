import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

const rules = [
  ['NAP5', 'Keep cities peaceful', 'Do not attack NAP5 members’ cities or farms. Follow the kingdom’s published exceptions.'],
  ['Castle & KvK', 'Fight as one kingdom', 'Follow the battle plan, support rally leaders, and join your assigned groups.'],
  ['Castle rotation', 'Share the crown', 'Respect the agreed rotation and any changes confirmed by kingdom leadership.'],
  ['KvK preparation', 'Plan your spending', 'Save resources and speedups for preparation where possible; coordinate around kingdom goals.'],
  ['All-Out', 'Gather; avoid city attacks', 'Follow the active All-Out rules and event dates announced by leadership.'],
  ['Respect', 'Banter without bullying', 'Harassment, threats, and personal attacks are not acceptable.'],
  ['World Chat', 'Keep it civil', 'Raise conflicts with leadership instead of escalating them in public chat.'],
  ['Sanctuaries & rewards', 'Share fairly', 'Follow the agreed reward distribution and buff priorities.'],
  ['Outposts', 'Allocate fairly', 'Coordinate access to limited outposts and buffs across alliances.'],
  ['Newcomers', 'Welcome new players', 'Help new arrivals find the right alliance and understand current kingdom guidance.'],
]

export default function Rules() {
  return <div className="space-y-5">
    <PageHeader eyebrow="Kingdom handbook" title="Rules & FAQ" subtitle="Shared expectations for keeping Kingdom 167 organized, fair, and welcoming. Follow the latest leadership notice if a rule has been updated." art="./assets/art-nap-rules.webp" alt="Kingdom rules" />
    <div className="grid gap-3 md:grid-cols-2">{rules.map(([tag, title, body], i) => <Panel key={tag}><div className="flex gap-3"><span className="font-mono text-sm text-gold/70">{String(i + 1).padStart(2, '0')}</span><div><div className="eyebrow">{tag}</div><h2 className="mt-1 font-display text-base font-bold text-parchment">{title}</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">{body}</p></div></div></Panel>)}</div>
    <Panel><div className="eyebrow">Quick answers</div><details className="mt-3 border-b border-gold/10 py-3"><summary className="cursor-pointer text-sm font-semibold text-parchment">Where do I find event times and sign-ups?</summary><p className="mt-2 text-sm text-parchment/60">Check the Events and Side Events pages, then confirm sign-up details with your alliance lead.</p></details><details className="py-3"><summary className="cursor-pointer text-sm font-semibold text-parchment">Who should I contact about an alliance issue?</summary><p className="mt-2 text-sm text-parchment/60">Start with your alliance leadership. The contact page links to the alliance directory and transfer information.</p></details><a href="/contact" className="mt-3 inline-flex text-sm font-semibold text-gold-bright">Contact options →</a></Panel>
  </div>
}
