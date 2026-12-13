import { Panel } from '../../components/ui'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

export default function ITA() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="ITA"
        subtitle="Join International Trade Alliance in Kingdom 167."
        art="../../assets/hero-transfer.webp"
        alt="ITA alliance"
      />
      <Panel>
        <div className="flex items-center gap-2">
          <Icon name="shield" size={18} />
          <span>International Trade Alliance</span>
        </div>
      </Panel>
    </div>
  )
}