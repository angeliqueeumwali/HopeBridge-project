import { useCallback, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import { Eligibility, Commitment, Services, Careers, Donate, Where, Contact } from './components/Sections';
import Screening from './components/Screening';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';

const go = (id: string) =>
  window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);

export default function App() {
  const [screening, setScreening] = useState(false);

  const openScreening = useCallback(() => setScreening(true), []);
  const closeScreening = useCallback(() => setScreening(false), []);

  return (
    <>
      <Header />
      <main>
        <Hero onScreening={openScreening} />
        <Eligibility onScreening={openScreening} />
        <Commitment />
        <Services />
        <Careers />
        <Donate />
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
