// src/App.jsx
import { useLayoutEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Directions from './components/Directions';
import Features from './components/Features';
import TransportSeo from './components/TransportSeo';
import LocalSeo from './components/LocalSeo';
import PlatformsTeaser from './components/PlatformsTeaser';
import FuelPage, { FuelIntro } from './pages/FuelPage';
import Regatta from './components/Regatta';
import Shop from './components/Shop';
import Faq from './components/Faq';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ForguardWialonPage from './pages/ForguardWialonPage';
import PrivacyPage from './pages/PrivacyPage';

export default function App() {
  useLayoutEffect(() => {
    const hash = window.location.hash;
    if (!hash) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    // The browser may have looked for the fragment before React mounted.
    const align = () => target.scrollIntoView({ block: 'start', behavior: 'instant' });
    align();
    const initialY = window.scrollY;
    let active = true;
    document.fonts.ready.then(() => {
      if (active && window.location.hash === hash && window.scrollY === initialY) align();
    });
    return () => { active = false; };
  }, []);

  const isForguardWialonPage = window.location.pathname.includes('/forguard-wialon');

  return (
    <div>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-primary focus:underline">
        Przejdź do treści głównej
      </a>
      <Header />
      {window.location.pathname.startsWith('/kontrola-paliwa/') ? (
        <FuelPage />
      ) : window.location.pathname.startsWith('/polityka-prywatnosci/') ? (
        <PrivacyPage />
      ) : isForguardWialonPage ? (
        <ForguardWialonPage />
      ) : (
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Directions />
          <Features />
          <TransportSeo />
          <LocalSeo />
          <FuelIntro />
          <PlatformsTeaser />
          <Regatta />
          <Shop />
          <Faq />
          <ContactForm />
        </main>
      )}
      <Footer />
      <BackToTop />
    </div>
  );
}
