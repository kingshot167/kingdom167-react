import { useEffect, useState } from 'react'
import Icon from './Icon'

// The kingdom clock is isolated so its one-second updates do not re-render
// the application shell or the page beneath it.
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
    let id = setInterval(update, 1000)
    const onVisibility = () => {
      clearInterval(id)
      if (document.hidden) return
      update()
      id = setInterval(update, 1000)
    }

    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      clearInterval(id)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <span className="app-header-clock-text">{time}</span>
}

export default function AppHeader({
  page, title, isAdmin, user, sidebarUser, appMode,
  onNavigate, onOpenMobileNav, onOpenSearch, onSignOut, onLogin,
}) {
  return (
    <header className="royal-header app-header-shell flex items-center gap-2 px-2.5 py-2 sm:gap-3 sm:px-3">
      {/* On a normal mobile browser this opens the navigation drawer.
          In app mode, and on desktop, it is a direct Home shortcut. */}
      {!appMode && (
        <button
          onClick={onOpenMobileNav}
          aria-label="Open navigation"
          className="app-header-icon-btn shrink-0 md:hidden"
        >
          <Icon name="home" size={19} />
        </button>
      )}
      <button
        onClick={() => onNavigate('home')}
        aria-label="Go to home"
        className={`app-header-icon-btn shrink-0 ${appMode ? 'flex' : 'hidden md:flex'}`}
      >
        <Icon name="home" size={19} />
      </button>

      <div className="app-header-title-wrap min-w-0 flex-1">
        <div className="app-header-eyebrow hidden truncate sm:block">Kingdom 167 · {title}</div>
        <div className="app-header-title truncate">{title}</div>
      </div>

      <div className="app-header-clock shrink-0">
        <span className="app-header-clock-label hidden sm:block">Kingdom Time</span>
        <KingdomClock />
      </div>

      {isAdmin && page !== 'admin' && (
        <button
          onClick={() => onNavigate('admin')}
          className="app-header-admin hidden shrink-0 items-center gap-1.5 sm:flex"
        >
          <Icon name="sparkles" size={13} /> <span>Edit Site</span>
        </button>
      )}
      {isAdmin && page !== 'console' && (
        <button
          onClick={() => onNavigate('console')}
          className="app-header-admin hidden shrink-0 items-center gap-1.5 sm:flex"
          data-testid="button-master-console"
        >
          <Icon name="crown" size={13} /> <span>Master</span>
        </button>
      )}

      <button
        onClick={onOpenSearch}
        aria-label="Search the realm"
        className="app-header-icon-btn app-header-search shrink-0"
      >
        <Icon name="search" size={18} />
      </button>

      {/* Language selector placeholder — visual only until translations are implemented. */}
      <button
        type="button"
        aria-label="Language selector — coming soon"
        title="Language selector coming soon"
        aria-disabled="true"
        className="app-header-language shrink-0"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <circle cx="12" cy="12" r="8.6" />
          <path d="M3.8 12h16.4M12 3.4c2.2 2.3 3.3 5.2 3.3 8.6s-1.1 6.3-3.3 8.6c-2.2-2.3-3.3-5.2-3.3-8.6S9.8 5.7 12 3.4Z" />
          <path d="M5.4 7.1h13.2M5.4 16.9h13.2" />
        </svg>
      </button>

      {user ? (
        <button onClick={onSignOut} className="app-header-account shrink-0">
          <Icon name="logout" size={13} />
          <span className="hidden max-w-[8rem] truncate sm:inline">{sidebarUser?.name}</span>
        </button>
      ) : (
        <button onClick={onLogin} className="app-header-login btn-primary shrink-0" data-testid="button-leader-login">
          <Icon name="crown" size={14} />
          <span>Login</span>
        </button>
      )}
    </header>
  )
}
