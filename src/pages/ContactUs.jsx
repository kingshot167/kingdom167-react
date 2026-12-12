import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

const contacts = [
  { title: 'Alliance questions', body: 'For alliance schedules, recruitment, or member support, start with the alliance leadership.', href: '/alliances', action: 'Browse alliances' },
  { title: 'Transfer enquiries', body: 'Planning a move to Kingdom 167? Read the requirements and send a transfer request.', href: '/transfer', action: 'Transfer information' },
  { title: 'Kingdom rules', body: 'Check the shared rules and answers to common questions before contacting leadership.', href: '/rules', action: 'Read rules & FAQ' },
]

export default function ContactUs() {
  return <div className="space-y-5">
    <PageHeader eyebrow="Kingdom 167 · Get in touch" title="Contact Us" subtitle="Choose the contact path that best fits your question. Alliance-specific matters are best directed to that alliance’s leadership." art="./assets/hero-council.webp" alt="Kingdom 167" />
    <div className="grid gap-4 md:grid-cols-2">
      {contacts.map((item) => <Panel key={item.title}><h2 className="font-display text-lg font-bold text-parchment">{item.title}</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">{item.body}</p><a className="mt-4 inline-flex text-sm font-semibold text-gold-bright hover:text-gold" href={item.href}>{item.action} →</a></Panel>)}
      <Panel><h2 className="font-display text-lg font-bold text-parchment">Community Discord</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">Join the community conversation or ask a general question.</p><a className="mt-4 inline-flex text-sm font-semibold text-gold-bright hover:text-gold" href="https://discord.gg/rcxJCh97A" target="_blank" rel="noreferrer">Open Discord invite ↗</a></Panel>
    </div>
  </div>
}
