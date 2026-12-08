import { useCallback, useState } from 'react';
import Splash from './components/Splash';
import Header from './components/Header';
import Hero from './components/Hero';
import { Eligibility, Services, Careers, Team, Where, Contact } from './components/Sections';
import Screening from './components/Screening';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

const go = (id: string) =>
  window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);

export default function App() {
  const [splash, setSplash] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem('hb_splash') !== '1';
    } catch {
      return true;
    }
  });
  const [screening, setScreening] = useState(false);

  const closeSplash = (target?: string) => {
    try {
      sessionStorage.setItem('hb_splash', '1');
    } catch {
      /* ignore */
    }
    setSplash(false);
    if (target) go(target);
  };

  const openScreening = useCallback(() => setScreening(true), []);
  const closeScreening = useCallback(() => setScreening(false), []);

  return (
    <>
      {splash && <Splash onDone={closeSplash} />}
      <Header />
      <main>
        <Hero onScreening={openScreening} />
        <Eligibility onScreening={openScreening} />
        <Services />
        <Careers />
        <Team />
        <Where />
        <Contact />
      </main>
      <Footer />
      <Chatbot onScreening={openScreening} />
      {screening && (
        <Screening
          onClose={closeScreening}
          onGo={(id) => {
            closeScreening();
            go(id);
          }}
        />
      )}
    </>
  );
}
