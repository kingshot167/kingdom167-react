import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

export default function AllianceBrawl() {
  return <div className="space-y-5">
    <PageHeader eyebrow="Alliance versus alliance · 50 kingdom places" title="Alliance Brawl" subtitle="Ten squads compete for the kingdom. Each squad fields five mains, keeping the roster focused and reward positions clear." art="./assets/hero-events.webp" alt="Kingdom event" />
    <div className="grid gap-4 md:grid-cols-2">
      <Panel glow><div className="eyebrow">Kingdom format</div><h2 className="mt-2 font-display text-xl font-bold text-parchment">Ten squads · fifty mains</h2><div className="mt-4 divide-y divide-gold/10 text-sm"><div className="flex justify-between py-2 text-parchment/60"><span>Squads</span><b className="text-parchment">10</b></div><div className="flex justify-between py-2 text-parchment/60"><span>Mains per squad</span><b className="text-parchment">5</b></div><div className="flex justify-between py-2 text-parchment/60"><span>Total main places</span><b className="text-parchment">50</b></div><div className="flex justify-between py-2 text-parchment/60"><span>Roster lock</span><b className="text-parchment">Sunday · 23:00 UTC</b></div></div></Panel>
      <Panel><div className="eyebrow">Eligibility</div><h2 className="mt-2 font-display text-xl font-bold text-parchment">Be in your Brawl Alliance at lock</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">The original kingdom format requires participating alliances to rank in the K167 top 20. Confirm the active round’s eligibility and deadline with your Brawl lead.</p><p className="mt-3 text-xs text-gold/70">Roster registration is coordinated by alliance leads; this page does not submit sign-ups.</p></Panel>
    </div>
    <Panel><div className="eyebrow">Rewards & strategy</div><h2 className="mt-2 font-display text-lg font-bold text-parchment">Mains lead; farms support</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">The published format awards the top ten on a win and top five on a loss. Farm accounts can help alliance points, while keeping the main roster positioned for rewards. Check with your alliance lead for current round rules.</p></Panel>
  </div>
}
