import { useState, useEffect } from 'react';
import { MotionConfig, motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [resumeNotice, setResumeNotice] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 450);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleResumeUnavailable = () => {
    setResumeNotice(true);
    const homeEl = document.getElementById('home');
    if (homeEl) {
      homeEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-transparent text-text min-h-[100dvh] font-inter selection:bg-primary/20 selection:text-text overflow-x-hidden flex flex-col relative">
        <motion.div
          style={{ scaleX }}
          className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 origin-left z-[60] pointer-events-none"
          aria-hidden="true"
        />
        <Navbar onResumeUnavailable={handleResumeUnavailable} />
        <main>
          <Hero
            resumeNotice={resumeNotice}
            onResumeUnavailable={() => setResumeNotice(true)}
          />
          <TechMarquee />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <Contact />
        </main>
        <Footer />
        <AnimatePresence>
          {showBackToTop && (
            <motion.a
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              href="#home"
              aria-label="Scroll back to top"
              className="fixed bottom-6 right-6 z-40 h-10 w-10 rounded-full btn-primary flex items-center justify-center shadow-lg"
            >
              <ArrowUp size={18} aria-hidden="true" />
            </motion.a>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}

export default App;
