import { Panel } from '../components/ui'
import PageHeader from '../components/PageHeader'

const week = [
  ['Monday', '00:00', 'Alliance sign-up opens.'],
  ['Tuesday', '19:00', 'Move into the Flame Dragon alliances; confirm Championship registration before its deadline.'],
  ['Wednesday', '24:00', 'Open alliance chests in 167 to level up event skills.'],
  ['Thursday', '15:00–23:59', 'Confirm all participants are in and signed up. Final roster lock is at 23:59 UTC.'],
  ['Friday', '00:01', 'Signed-up players may leave the event alliance after roster lock. Coordinate sanctuary plans.'],
  ['Saturday', '—', 'Kingdom practice and castle coordination.'],
  ['Sunday', '11:00–17:00', 'Battlefield opens at 11:00 UTC; capital battle ends at 17:00 UTC.'],
]

export default function FlameDragonTyrant() {
  return <div className="space-y-5">
    <PageHeader eyebrow="Palace battle · Kingdom 167" title="Flame Dragon Tyrant" subtitle="Coordinate the sign-up week, lock the roster, and fight for Palace occupation time. All listed times are UTC; confirm each round’s schedule with kingdom leadership." art="./assets/art-fire-tyrant.webp" alt="Flame Dragon Tyrant" />
    <Panel><div className="eyebrow">Weekly timeline · UTC</div><div className="mt-3 divide-y divide-gold/10">{week.map(([day, time, detail]) => <div key={day} className="grid gap-1 py-3 sm:grid-cols-[7rem_8rem_1fr] sm:items-start"><b className="text-sm text-parchment">{day}</b><span className="font-mono text-xs text-gold/80">{time}</span><p className="text-sm leading-relaxed text-parchment/60">{detail}</p></div>)}</div></Panel>
    <div className="grid gap-4 md:grid-cols-2">
      <Panel><div className="eyebrow">Palace · win condition</div><h2 className="mt-2 font-display text-lg font-bold text-parchment">Occupation time decides the battle</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">Protect the Rally Captain holding the Palace. If the Captain is defeated, occupation time stops. Keep the defence focused on the throne.</p></Panel>
      <Panel><div className="eyebrow">Aeries · support positions</div><h2 className="mt-2 font-display text-lg font-bold text-parchment">Use the four Aeries to support the push</h2><p className="mt-2 text-sm leading-relaxed text-parchment/60">Aeries provide buffs and pressure around the Palace. Follow the assignment from your event leads and avoid weakening the Palace defence to chase side objectives.</p></Panel>
    </div>
    <Panel><h2 className="font-display text-lg font-bold text-parchment">Roster and sign-up</h2><p className="mt-2 text-sm text-parchment/60">Confirm your assigned event alliance and roster status with your alliance lead. Online sign-up tools are not connected on this page.</p><a href="/side-events" className="mt-3 inline-flex text-sm font-semibold text-gold-bright">Open event schedule →</a></Panel>
  </div>
}
