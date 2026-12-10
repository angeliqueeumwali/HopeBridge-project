import { useEffect, useState } from 'react';
import { SERVICES } from '../config';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function Header({ route = '/' }: { route?: string }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);

  useEffect(() => {
    const onPrompt = (e: Event) => { e.preventDefault(); setInstallEvent(e as InstallPromptEvent); };
    const onInstalled = () => setInstallEvent(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => { window.removeEventListener('beforeinstallprompt', onPrompt); window.removeEventListener('appinstalled', onInstalled); };
  }, []);

  const install = async () => { if (!installEvent) return; await installEvent.prompt(); await installEvent.userChoice; setInstallEvent(null); };
  const closeAll = () => { setOpen(false); setServicesOpen(false); };

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a className="brand" href="#/" onClick={closeAll}>
          <img className="brand-logo" src="/images/logo.png" alt="HopeBridge Residential Care LLC" />
        </a>

        <nav className={'nav' + (open ? ' open' : '')} aria-label="Main">
          <a className={route === '/' ? 'active-link' : ''} href="#/" onClick={closeAll}>Home</a>
          <div className={'nav-dropdown' + (servicesOpen ? ' open' : '')} onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
            <a className={route.startsWith('/services') ? 'active-link' : ''} href="#/services" onClick={(e) => { if (window.innerWidth <= 860) { e.preventDefault(); setServicesOpen((s) => !s); } else closeAll(); }}>
              Our Services ▾
            </a>
            <div className="dropdown-menu">
              <a href="#/services" onClick={closeAll}><strong>All Services Overview</strong></a>
              {SERVICES.map((s) => (
                <a key={s.id} href={'#/services/' + s.id} onClick={closeAll}>{s.title}</a>
              ))}
            </div>
          </div>
          <a className={route === '/about' ? 'active-link' : ''} href="#/about" onClick={closeAll}>About Us</a>
          <a className={route === '/careers' ? 'active-link' : ''} href="#/careers" onClick={closeAll}>Join Our Team</a>
          <div className="nav-cta-group">
            <a className="btn btn-small btn-donate" href="#/donate" onClick={closeAll}>Donate</a>
            <a className="btn btn-small" href="#/contact" onClick={closeAll}>Contact Us</a>
          </div>
          {installEvent && <button className="btn btn-small btn-light" onClick={install}>Install app</button>}
        </nav>

        <button className="hamburger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
