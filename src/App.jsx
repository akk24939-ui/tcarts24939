import React, { useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeProvider';
import CollegeWelcomeScreen from './components/CollegeWelcomeScreen';
import CursorEffects from './components/CursorEffects';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HeritageSection from './components/HeritageSection';
import AnalyticsDashboard from './components/analytics/AnalyticsDashboard';
import AcademicsSection from './components/AcademicsSection';
import ResearchSection from './components/ResearchSection';
import PlacementsSection from './components/PlacementsSection';
import CampusLifeSection from './components/CampusLifeSection';
import PortalsSection from './components/PortalsSection';
import Footer from './components/Footer';
import SearchModal from './components/SearchModal';
import AIChatbotShortcut from './components/AIChatbotShortcut';

gsap.registerPlugin(ScrollTrigger);

const WELCOME_SESSION_KEY = 'tc-welcome-entered';

function getInitialEnteredState() {
  if (typeof window === 'undefined') return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get('welcome') === '1') {
      window.sessionStorage.removeItem(WELCOME_SESSION_KEY);
      return false;
    }
    return window.sessionStorage.getItem(WELCOME_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function CollegeLandingContent() {
  const { prefersReducedMotion } = useTheme();
  const [hasEntered, setHasEntered] = useState(getInitialEnteredState);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleEnterWebsite = useCallback(() => {
    try {
      window.sessionStorage.setItem(WELCOME_SESSION_KEY, 'true');
      const url = new URL(window.location.href);
      if (url.searchParams.has('welcome')) {
        url.searchParams.delete('welcome');
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // Ignore storage errors
    }
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [prefersReducedMotion]);

  const handleReplayWelcome = useCallback(() => {
    try {
      window.sessionStorage.removeItem(WELCOME_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    setSearchOpen(false);
    setHasEntered(false);
  }, []);

  // Smooth scrolling via Lenis synced cleanly with GSAP ScrollTrigger once user enters the website
  useEffect(() => {
    if (!hasEntered || prefersReducedMotion) return undefined;

    window.scrollTo(0, 0);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [hasEntered, prefersReducedMotion]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <CursorEffects />

        <AnimatePresence mode="wait">
          {!hasEntered ? (
            <CollegeWelcomeScreen key="welcome" onEnter={handleEnterWebsite} />
          ) : (
            <motion.div
              key="homepage"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative min-h-screen"
            >
              <Navbar onOpenSearch={() => setSearchOpen(true)} />
              <motion.main
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.2 : 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <HeroSection />
                <HeritageSection />
                <AnalyticsDashboard />
                <AcademicsSection />
                <ResearchSection />
                <PlacementsSection />
                <CampusLifeSection />
                <PortalsSection />
              </motion.main>
              <Footer onReplayWelcome={handleReplayWelcome} />
              <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
              <AIChatbotShortcut />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <CollegeLandingContent />
    </ThemeProvider>
  );
}
