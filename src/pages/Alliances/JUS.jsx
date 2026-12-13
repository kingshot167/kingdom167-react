import { Panel } from '../../components/ui'
import Icon from '../../components/Icon'
import PageHeader from '../../components/PageHeader'

export default function JUS() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="JUS"
        subtitle="Join Justice in Kingdom 167."
        art="../../assets/hero-transfer.webp"
        alt="JUS alliance"
      />
      <Panel>
        <div className="flex items-center gap-2">
          <Icon name="shield" size={18} />
          <span>Justice</span>
        </div>
      </Panel>
    </div>
  )
}