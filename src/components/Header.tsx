import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../config';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
}

export default function Header() {
  const [open, setOpen] = useState(false);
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
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <img className="brand-logo" src="/images/logo.png" alt="HopeBridge Residential Care LLC" />
        </a>

        <nav className={'nav' + (open ? ' open' : '')} aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.id} href={'#' + l.id} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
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
