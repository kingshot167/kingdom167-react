import { Panel } from '../components/ui'
import Icon from '../components/Icon'
import PageHeader from '../components/PageHeader'


function TransferMonitor({ isAdmin }) {
  return (
    <Panel className="p-0 overflow-hidden">
      <iframe
        src={TRANSFER_FORM_URL}
        width="100%"
        height="700"
        frameBorder="0"
        marginHeight="0"
        marginWidth="0"
        title="167 Transfer Form"
        style={{ border: 'none', minHeight: '700px' }}
      >
        Loading…
      </iframe>
    </Panel>
  )
}

export default function Transfer() {
  return (
    <div className="space-y-4">
      <PageHeader
        eyebrow="Recruitment Open"
        title="Transfer to Kingdom 167"
        subtitle="Your power deserves a better home."
        art="./assets/hero-transfer.webp"
        alt="Transfer to 167"
      />
      <TransferMonitor isAdmin={false} />
    </div>
  )
}
