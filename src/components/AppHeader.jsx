import { useEffect, useState } from 'react'
import Icon from './Icon'

// The kingdom clock, as its own component.
//
// It ticks once a second, and it used to tick as state held in App -- so every
// second the whole application re-rendered: the header, the sidebar, and the
// entire lazily-loaded page below it. On the Battle Lab, where a result screen
// is thousands of nodes, that alone was enough to make scrolling stutter. The
// clock is the only thing on the page that changes each second, so it is the
// only thing that should re-render.
function KingdomClock() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => {
      const d = new Date()
      setTime(
        `${String(d.getUTCHours()).padStart(2, '0')}:` +
        `${String(d.getUTCMinutes()).padStart(2, '0')}:` +
        `${String(d.getUTCSeconds()).padStart(2, '0')} UTC`
      )
    }
    update()
    // A hidden tab has no clock to read; browsers clamp the interval anyway,
    // which leaves the displayed time wrong on return. Stopping and resyncing
    // is both cheaper and more accurate than being clamped.
    let id = setInterval(update, 1000)
    const onVisibility = () => {
      clearInterval(id)
      if (document.hidden) return
      update()
      id = setInterval(update, 1000)
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => { clearInterval(id); document.removeEventListener('visibilitychange', onVisibility) }
  }, [])
  return <span className="font-mono text-xs font-semibold text-gold-bright tabular-nums">{time}</span>
}

// The top bar. Extracted from App so its layout can be exercised at a real
// phone width without booting the whole app behind a login.
//
// Every child here is fighting for the same row, and on a narrow screen the
// row loses. The rules that keep it on one line:
//
//   * the title block is `min-w-0` -- a flex child defaults to
//     `min-width: auto`, which refuses to shrink below its own text, so
//     `flex-1` alone was not enough and the long titles wrapped instead;
//   * everything to its right is `shrink-0`, so the title is the only thing
//     that gives;
//   * the eyebrow is hidden on phones. It reads "Kingdom 167 - War Room"
//     directly above a title reading "War Room", so on the width where
//     something has to go, it is the half that is already said;
//   * the signed-in name is capped and truncated. "Sparta (Sovereign)" is
//     wider than the button it sits in.
export default function AppHeader({
  page, title, isAdmin, user, sidebarUser, appMode,
  onNavigate, onOpenMobileNav, onOpenSearch, onSignOut, onLogin,
}) {
  return (
    <header className="royal-header app-header flex items-center gap-1.5 px-2.5 py-2 sm:gap-2 sm:px-4 md:px-5">
      {/* The crest replaces the old Home control and is visible at every width. */}
      {!appMode && (
        <button
          type="button"
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="header-menu tap-target shrink-0 md:hidden"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      )}

      <img
        src="/assets/crest-167-sm.webp"
        alt="Kingdom 167 crest"
        width="42"
        height="42"
        className="header-crest crest-pulse shrink-0 object-contain"
      />

      <div className="header-brand min-w-0 flex-1">
        <div className="header-eyebrow truncate">Kingdom 167 · {title}</div>
        <div className="header-page-title truncate">{title}</div>
      </div>

      <div className="header-clock shrink-0">
        <span className="header-clock-label">Kingdom Time</span>
        <KingdomClock />
      </div>

      {isAdmin && page !== 'admin' && (
        <button onClick={() => onNavigate('admin')} className="header-admin hidden shrink-0 sm:flex">
          <Icon name="sparkles" size={13} /> Edit Site
        </button>
      )}
      {isAdmin && page !== 'console' && (
        <button onClick={() => onNavigate('console')} className="header-admin hidden shrink-0 sm:flex" data-testid="button-master-console">
          <Icon name="crown" size={13} /> Master
        </button>
      )}

      <button
        onClick={onOpenSearch}
        aria-label="Search the realm"
        className="header-icon-button shrink-0"
      >
        <Icon name="search" size={17} />
      </button>

      {/* Visual-only language control for now; no dropdown or locale change yet. */}
      <button
        type="button"
        aria-label="Language selection coming soon"
        aria-disabled="true"
        className="header-icon-button header-language shrink-0"
        title="Language selection coming soon"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3c2.3 2.4 3.4 5.4 3.4 9s-1.1 6.6-3.4 9c-2.3-2.4-3.4-5.4-3.4-9S9.7 5.4 12 3Z" />
        </svg>
      </button>

      {user ? (
        <button onClick={onSignOut} className="header-account shrink-0">
          <Icon name="logout" size={13} />
          <span className="hidden max-w-[8rem] truncate sm:inline">{sidebarUser?.name}</span>
        </button>
      ) : (
        <button onClick={onLogin} className="btn-primary header-login shrink-0" data-testid="button-leader-login">
          <Icon name="crown" size={13} /> <span>Login</span>
        </button>
      )}
    </header>
  )
}
