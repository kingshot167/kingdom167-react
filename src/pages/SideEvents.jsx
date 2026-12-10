import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

export default function SideEvents() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="Side Events"
        subtitle="Join us for exciting side events!"
        art="./assets/hero-transfer.webp"
        alt="Side Events"
      />

      <div className="grid gap-4 md:grid-cols-2">
        <Panel>
          <h2 className="font-display text-lg font-bold text-parchment">Sample Event One</h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment/65">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
            vitae justo at arcu consequat feugiat.
          </p>
        </Panel>
        <Panel>
          <h2 className="font-display text-lg font-bold text-parchment">Sample Event Two</h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment/65">
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            Ut enim ad minim veniam, quis nostrud exercitation.
          </p>
        </Panel>
        <Panel>
          <h2 className="font-display text-lg font-bold text-parchment">Sample Event Three</h2>
          <p className="mt-2 text-sm leading-relaxed text-parchment/65">
            Duis aute irure dolor in reprehenderit in voluptate velit esse
            cillum dolore eu fugiat nulla pariatur.
          </p>
        </Panel>
      </div>
    </div>
  )
}
