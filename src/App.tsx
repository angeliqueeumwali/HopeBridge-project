import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import { Eligibility, Commitment, Services, ServiceDetail, Careers, Donate, Where, Contact } from './components/Sections';
import Screening from './components/Screening';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash.replace(/^#/, '') || '/');
  const [screening, setScreening] = useState(false);

  useEffect(() => {
    const onHash = () => {
      setRoute(window.location.hash.replace(/^#/, '') || '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const openScreening = useCallback(() => setScreening(true), []);
  const closeScreening = useCallback(() => setScreening(false), []);

  const renderPage = () => {
    if (route === '/about') return <Commitment fullPage />;
    if (route === '/services') return <Services fullPage />;
    if (route.startsWith('/services/')) return <ServiceDetail slug={route.replace('/services/', '')} />;
    if (route === '/careers') return <Careers fullPage />;
    if (route === '/donate') return <Donate fullPage />;
    if (route === '/contact') return <Contact fullPage />;
    return (
      <>
        <Hero onScreening={openScreening} />
        <Eligibility onScreening={openScreening} />
        <Commitment />
        <Services />
        <Where />
      </>
    );
  };

  return (
    <>
      <Header route={route} />
      <main>{renderPage()}</main>
      <Footer />
      <Chatbot onScreening={openScreening} />
      {screening && (
        <Screening
          onClose={closeScreening}
          onGo={(id) => {
            closeScreening();
            const map: Record<string, string> = { commitment: '/about', services: '/services', careers: '/careers', donate: '/donate', contact: '/contact' };
            window.location.hash = map[id] || '/';
          }}
        />
      )}
    </>
  );
}
