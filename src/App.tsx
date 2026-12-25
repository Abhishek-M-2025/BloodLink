import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { IntroAnimation } from './components/IntroAnimation';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { BloodRequestsPage } from './pages/BloodRequestsPage';
import { DonateBloodPage } from './pages/DonateBloodPage';
import { FindDonorsPage } from './pages/FindDonorsPage';
import { HomePage } from './pages/HomePage';

const INTRO_STORAGE_KEY = 'bloodlink_intro_seen_v1';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace('#', ''));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
  });

  function handleIntroComplete() {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }

  function handleReplayIntro() {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollManager />
        {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
        <div className="flex min-h-screen flex-col bg-cream text-navy">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/find-donors" element={<FindDonorsPage />} />
              <Route path="/blood-requests" element={<BloodRequestsPage />} />
              <Route path="/donate" element={<DonateBloodPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer onReplayIntro={handleReplayIntro} />
          <BackToTop />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
