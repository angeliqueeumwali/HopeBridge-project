import { useEffect, useState } from 'react';
import { NAV_LINKS, SERVICES } from '../config';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as InstallPromptEvent);
    };
    const onInstalled = () => setInstallEvent(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice;
    setInstallEvent(null);
  };

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#home" onClick={() => { setOpen(false); setServicesOpen(false); }}>
          <img className="brand-logo" src="/images/logo.png" alt="HopeBridge Residential Care LLC" />
        </a>

        <nav className={'nav' + (open ? ' open' : '')} aria-label="Main">
          {NAV_LINKS.map((l) =>
            l.id === 'services' ? (
              <div
                key={l.id}
                className={'nav-dropdown' + (servicesOpen ? ' open' : '')}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <a
                  href="#services"
                  aria-haspopup="true"
                  aria-expanded={servicesOpen}
                  onClick={(e) => {
                    if (window.innerWidth <= 860) {
                      e.preventDefault();
                      setServicesOpen((s) => !s);
                    } else {
                      setOpen(false);
                    }
                  }}
                >
                  Our Services ▾
                </a>
                <div className="dropdown-menu">
                  {SERVICES.map((s) => (
                    <a
                      key={s.id}
                      href={'#' + s.id}
                      onClick={() => {
                        setOpen(false);
                        setServicesOpen(false);
                      }}
                    >
                      {s.title}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={l.id} href={'#' + l.id} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            )
          )}
          {installEvent && (
            <button className="btn btn-small" onClick={install}>
              Install app
            </button>
          )}
        </nav>

        <button
          className="hamburger"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
