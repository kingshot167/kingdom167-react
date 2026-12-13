import { Panel } from '../../components/ui'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

export default function TNW() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="TNW"
        subtitle="Join The Night's Watch in Kingdom 167."
        art="../../assets/hero-transfer.webp"
        alt="TNW alliance"
      />
      <Panel>
        <div className="flex items-center gap-2">
          <Icon name="shield" size={18} />
          <span>The Night's Watch</span>
        </div>
      </Panel>
    </div>
  )
}