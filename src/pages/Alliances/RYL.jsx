import { Panel } from '../../components/ui'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

export default function RYL() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="RYL"
        subtitle="Join RoyalLegionairs in Kingdom 167."
        art="../../assets/hero-transfer.webp"
        alt="RYL alliance"
      />
      <Panel>
        <div className="flex items-center gap-2">
          <Icon name="shield" size={18} />
          <span>RoyalLegionairs</span>
        </div>
      </Panel>
    </div>
  )
}