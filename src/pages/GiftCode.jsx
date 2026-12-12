import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

export default function GiftCode() {
  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Kingshot player resource"
        title="Gift Codes"
        subtitle="Find current community-reported codes and redeem them through Kingshot’s official redemption service."
        art="./assets/hero-guides.webp"
        alt="Kingshot guides and resources"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Panel glow>
          <div className="eyebrow">Active gift codes</div>
          <h2 className="mt-2 font-display text-xl font-bold text-parchment">
            Check the latest codes
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment/60">
            Review the community-maintained list before redeeming. Codes may
            expire or have account requirements.
          </p>
          <a
            className="mt-4 inline-flex text-sm font-semibold text-gold-bright hover:text-gold"
            href="https://kingshot.net/gift-codes/"
            target="_blank"
            rel="noopener noreferrer"
          >
            View the Kingshot.net code list ↗
          </a>
          <p className="mt-3 text-xs text-parchment/40">
            Community-sourced information; availability and eligibility can change.
          </p>
        </Panel>

        <Panel>
          <div className="eyebrow">Redeem a code</div>
          <h2 className="mt-2 font-display text-xl font-bold text-parchment">
            Use the official service
          </h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-parchment/60">
            <li>Copy your player ID from your in-game profile.</li>
            <li>
              Submit your player ID and gift code through the official Century
              Games redemption service, or use the in-game redemption flow.
            </li>
            <li>Check your in-game mail for the reward.</li>
          </ol>
          <p className="mt-3 text-xs text-parchment/40">
            Codes may be limited or single use. Confirm the code and account
            before submitting.
          </p>
        </Panel>
      </div>

      <Panel>
        <div className="eyebrow">Before you submit</div>
        <p className="mt-2 text-sm leading-relaxed text-parchment/60">
          Your player ID and gift code are sent to Century Games when you redeem
          through its service. This Kingdom 167 page does not save or transmit
          those details.
        </p>
      </Panel>
    </div>
  )
}