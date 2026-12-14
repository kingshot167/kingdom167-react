/**
 * The portal's public routes, and what each one says about itself.
 *
 * One list, read by three things that used to disagree or simply not exist:
 * the per-route <title> and description the browser sets on navigation, the
 * static HTML the build prerenders for crawlers, and sitemap.xml.
 *
 * `index: false` marks a screen that must never be indexed -- the admin
 * console, the war room, a leader's portal. Those are not secret by virtue of
 * being unlisted, but there is no reason to invite a crawler into them, and a
 * signed-out visitor arriving from a search result only ever sees a login
 * prompt.
 */
export const ROUTES = [
  {
    id: 'dashboard', path: '/', index: true, changefreq: 'daily', priority: '1.0',
    // "Kingdom 167" alone is unwinnable: chapter 846 of the Kingdom manga owns
    // every form of it. "Kingshot" and "K846" are what separate this from that,
    // and they are what a player actually types. The trackers that currently
    // outrank the portal for its own name use both.
    title: 'Kingdom 167 (K167) — Official Kingshot Kingdom Portal',
    description: "The official portal for Kingdom 167 (K167) in Kingshot: the crown, the five alliances, bear hunt and KvK schedules, rankings, transfer windows and guides.",
  },
  {
    id: 'about', path: '/about', index: true, changefreq: 'monthly', priority: '0.8',
    title: 'About Kingdom 167 (K167) — Kingshot Atlas Standing & KvK Record',
    description: "Kingdom 167's Kingshot Atlas standing, KvK win record, full match history, transfer windows and kingdom reputation, rebuilt from the public trackers.",
  },
  {
    id: 'alliances', path: '/alliances', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingdom 167 Alliances | Kingshot',
    description: 'The five alliances of Kingdom 167: leadership, power, bear hunt and rally schedules, and how to join each one.',
  },
  {
    id: 'tnw', path: '/alliances/TNW', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingdom 167 TNW Alliance | Kingshot',
    description: 'The five alliances of Kingdom 167: leadership, power, bear hunt and rally schedules, and how to join each one.',
  },
  {
    id: 'jus', path: '/alliances/JUS', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingdom 167 JUS Alliance | Kingshot',
    description: 'The five alliances of Kingdom 167: leadership, power, bear hunt and rally schedules, and how to join each one.',
  },
  {
    id: 'ita', path: '/alliances/ITA', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingdom 167 ITA Alliance | Kingshot',
    description: 'The five alliances of Kingdom 167: leadership, power, bear hunt and rally schedules, and how to join each one.',
  },
  {
    id: 'ryl', path: '/alliances/RYL', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingdom 167 RYL Alliance | Kingshot',
    description: 'The five alliances of Kingdom 167: leadership, power, bear hunt and rally schedules, and how to join each one.',
  },
  {
    id: 'one', path: '/alliances/ONE', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingdom 167 ONE Alliance | Kingshot',
    description: 'The five alliances of Kingdom 167: leadership, power, bear hunt and rally schedules, and how to join each one.',
  },
  {
    id: 'events', path: '/events', index: true, changefreq: 'daily', priority: '0.9',
    title: 'Kingdom 167 Events — Bear Hunts, KvK & Competition Schedule',
    description: "Every scheduled event in Kingdom 167: bear hunts, rallies, KvK phases, Castle Battle and the competitions ahead, with live countdowns.",
  },
  {
    id: 'timeline', path: '/timeline', index: true, changefreq: 'daily', priority: '0.8',
    title: 'Kingdom 167 (K167) Timeline — Every Kingshot Milestone & Unlock Date',
    description: 'The full Kingshot milestone history of Kingdom 167 (K167): hero and pet generations, Truegold tiers, Masters, feature unlocks and KvK firsts, with the dates ahead.',
  },
  {
    id: 'news', path: '/news', index: true, changefreq: 'daily', priority: '0.8',
    title: 'Kingdom 167 News — Announcements from the Realm',
    description: 'Announcements, KvK results and kingdom news from Kingdom 167.',
  },
  {
    id: 'guides', path: '/guides', index: true, changefreq: 'weekly', priority: '0.9',
    title: 'Kingshot Guides — Bear Hunt, Combat, Heroes & Gear',
    description: 'Kingshot strategy guides collected for Kingdom 167: bear hunt formations, combat mechanics, hero gear, Truegold and KvK preparation.',
  },
  {
    id: 'rankings', path: '/rankings', index: true, changefreq: 'weekly', priority: '0.8',
    title: 'Kingdom 167 Rankings — Commanders & Alliance Standings',
    description: 'Commander rankings and alliance standings across Kingdom 167.',
  },
  {
    id: 'transfer', path: '/transfer', index: true, changefreq: 'monthly', priority: '0.7',
    title: 'Transfer to Kingdom 167 — Windows, Groups & Requirements',
    description: 'How to transfer into Kingdom 167: open transfer windows, transfer group, what the kingdom looks for, and how to request a place.',
  },
  {
    id: 'apply', path: '/apply', index: true, changefreq: 'monthly', priority: '0.6',
    title: 'Apply to Kingdom 167 — Chief Minister & Noble Advisor',
    description: 'Apply for a ministry position in Kingdom 167 — Chief Minister or Noble Advisor.',
  },
  {
    id: 'battle-lab', path: '/battle-lab', index: true, changefreq: 'weekly', priority: '0.7',
    title: 'Kingshot Battle Lab — Formation & Combat Calculators',
    description: 'Combat and formation tools for Kingshot: march composition, bear hunt formations, rally impact and mystic trial planning.',
  },
  {
    id: 'privacy', path: '/privacy', index: true, changefreq: 'monthly', priority: '0.3',
    title: 'Privacy — Kingdom 167',
    description: 'What the Kingdom 167 portal stores, why, and how to have it removed.',
  },
  { id: 'directory', path: '/directory', index: true, changefreq: 'weekly', priority: '0.7', title: 'Kingdom 167 Directory — Alliances & Public Profiles', description: 'Browse Kingdom 167 alliance profiles and find the right place to start.' },
  { id: 'contact', path: '/contact', index: true, changefreq: 'monthly', priority: '0.5', title: 'Contact Kingdom 167 — Alliance & Transfer Enquiries', description: 'Find the right contact path for Kingdom 167 alliance, transfer, and community questions.' },
  { id: 'announcements', path: '/announcements', index: true, changefreq: 'daily', priority: '0.7', title: 'Kingdom 167 Announcements — Leadership Notices', description: 'Kingdom-wide notices, event updates, and reminders for Kingdom 167.' },
  { id: 'flame-dragon-tyrant', path: '/flame-dragon-tyrant', index: true, changefreq: 'weekly', priority: '0.8', title: 'Flame Dragon Tyrant — Kingdom 167 Event Guide', description: 'Review the Flame Dragon Tyrant event timeline, Palace strategy, Aeries, and roster guidance for Kingdom 167.' },
  { id: 'gift-code', path: '/gift-code', index: true, changefreq: 'weekly', priority: '0.6', title: 'Kingshot Gift Codes — Kingdom 167', description: 'Find community-reported Kingshot gift codes and learn how to redeem them safely.' },
  { id: 'alliance-brawl', path: '/alliance-brawl', index: true, changefreq: 'weekly', priority: '0.7', title: 'Alliance Brawl — Kingdom 167 Event Guide', description: 'Kingdom 167 Alliance Brawl format, eligibility, rewards, and registration guidance.' },
  { id: 'rules', path: '/rules', index: true, changefreq: 'monthly', priority: '0.6', title: 'Kingdom 167 Rules & FAQ', description: 'Shared Kingdom 167 guidance for NAP5, Castle, KvK, events, chat, rewards, and newcomers.' },

  // Signed-in surfaces. Routable, never indexed. Private: a signed-out visitor sees a login prompt.
  { id: 'apply-chief',   path: '/apply-chief',   index: false, title: 'Apply: Chief Minister — Kingdom 167' },
  { id: 'apply-noble',   path: '/apply-noble',   index: false, title: 'Apply: Noble Advisor — Kingdom 167' },
  { id: 'admin',         path: '/admin',         index: false, title: 'Admin — Kingdom 167' },
  { id: 'console',       path: '/console',       index: false, title: 'Master Console — Kingdom 167' },
  { id: 'leader-portal', path: '/leader-portal', index: false, title: 'Leader Portal — Kingdom 167' },
  { id: 'war-room',      path: '/war-room',      index: false, title: 'War Room — Kingdom 167' },
  { id: 'settings',      path: '/settings',      index: false, title: 'Settings — Kingdom 167' },
]

export const SITE_ORIGIN = 'https://kingdom167.com'

export const routeById = (id) => ROUTES.find((r) => r.id === id)
export const indexableRoutes = () => ROUTES.filter((r) => r.index)
