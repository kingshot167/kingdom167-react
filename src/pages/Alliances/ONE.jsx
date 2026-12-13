import { Panel } from '../../components/ui'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

export default function ONE() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="ONE"
        subtitle="Join One Nation Empire in Kingdom 167."
        art="../../assets/hero-transfer.webp"
        alt="ONE alliance"
      />
      <Panel>
        <div className="flex items-center gap-2">
          <Icon name="shield" size={18} />
          <span>One Nation Empire</span>
        </div>
      </Panel>
    </div>
  )
}