import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

export default function GiftCode() {
  return <div className="space-y-5">
    <PageHeader eyebrow="Kingshot player resource" title="Gift Codes" subtitle="Find current community-reported codes and redeem them through Kingshot’s official redemption service." art="./assets/hero-guides.webp" alt="Kingshot guides and resources" />
    <div className="grid gap-4 md:grid-cols-2">
      <Panel glow><div className="eyebrow">Code list</div><h2 className="mt-2 font-display text-xl font-bold text-parchment">Check the latest codes</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">Codes expire and may have eligibility limits. Review the current community-maintained list before trying a code.</p><a className="mt-4 inline-flex text-sm font-semibold text-gold-bright hover:text-gold" href="https://kingshot.net/gift-codes/" target="_blank" rel="noreferrer">View Kingshot.net codes ↗</a></Panel>
      <Panel><div className="eyebrow">Redeem safely</div><h2 className="mt-2 font-display text-xl font-bold text-parchment">Use the official service</h2><ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-parchment/60"><li>Copy your player ID from your in-game profile.</li><li>Use the official Kingshot gift-code redemption page or in-game redemption flow.</li><li>Check your in-game mail for the reward.</li></ol><p className="mt-3 text-xs text-parchment/40">This page does not collect or transmit your player ID or gift codes.</p></Panel>
    </div>
  </div>
}
