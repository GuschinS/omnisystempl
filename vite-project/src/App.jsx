// src/App.jsx
import Header from './components/Header';
import Hero from './components/Hero';
import Directions from './components/Directions';
import Features from './components/Features';
import TransportSeo from './components/TransportSeo';
import LocalSeo from './components/LocalSeo';
import PlatformsTeaser from './components/PlatformsTeaser';
import SportMonitoring from './components/SportMonitoring';
import Regatta from './components/Regatta';
import Shop from './components/Shop';
import Faq from './components/Faq';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ForguardWialonPage from './pages/ForguardWialonPage';
import PrivacyPage from './pages/PrivacyPage';

export default function App() {
  const isForguardWialonPage = window.location.pathname.includes('/forguard-wialon');

  return (
    <div>
      <Header />
      {window.location.pathname.startsWith('/polityka-prywatnosci/') ? (
        <PrivacyPage />
      ) : isForguardWialonPage ? (
        <ForguardWialonPage />
      ) : (
        <main>
          <Hero />
          <Directions />
          <Features />
          <TransportSeo />
          <LocalSeo />
          <PlatformsTeaser />
          <SportMonitoring />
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
