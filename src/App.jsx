import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { useTheme } from './hooks/useTheme';

import Cursor from './components/Cursor/Cursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Experience from './components/Experience/Experience';
import Services from './components/Services/Services';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

import './index.css';

gsap.registerPlugin(ScrollTrigger);

/* ── Page Loader ─────────────────────────────────────────── */
const Loader = ({ onComplete }) => {
  const loaderRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          ease: 'power2.inOut',
          onComplete,
        });
      },
    });

    tl.to(progressRef.current, {
      width: '100%',
      duration: 1.6,
      ease: 'power2.inOut',
    });
  }, [onComplete]);

  return (
    <div ref={loaderRef} className="loader" role="progressbar" aria-label="Loading portfolio">
      <div className="loader__logo">
        <span className="loader__logo-bracket">&lt;</span>
        <span className="loader__logo-name">Raj</span>
        <span className="loader__logo-dot">.</span>
        <span className="loader__logo-bracket">/&gt;</span>
      </div>
      <div className="loader__bar-wrap">
        <div ref={progressRef} className="loader__bar-fill" />
      </div>
      <p className="loader__text">Initialising portfolio…</p>
    </div>
  );
};

/* ── App ─────────────────────────────────────────────────── */
function App() {
  const { theme, toggleTheme } = useTheme();
  const [loading, setLoading] = useState(true);

  // Apply theme on mount before paint
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <>
      {/* Custom cursor (desktop only) */}
      {!loading && <Cursor />}

      {/* Page Loader */}
      {loading && <Loader onComplete={() => setLoading(false)} />}

      {/* Main content — visible after load */}
      <div
        style={{
          visibility: loading ? 'hidden' : 'visible',
          opacity: loading ? 0 : 1,
          transition: 'opacity 0.4s ease',
        }}
      >
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          <Services />
          <Contact />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
