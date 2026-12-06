import React from 'react';
import { createRoot } from 'react-dom/client';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Education from './components/Education.jsx';
import Projects from './components/Projects.jsx';
import Skills from './components/Skills.jsx';
import Certifications from './components/Certifications.jsx';
import Contact, { BackToTop } from './components/Contact.jsx';
import { useScrollReveal, useParallax } from './hooks/useMotion.js';
import './styles.css';

const APPROACH = ['Curiosity first', 'Clean code always', 'Progress over perfection'];

function ApproachStrip() {
  // The list is duplicated so the marquee can loop seamlessly; the copy is hidden from screen readers.
  const row = (hidden) => (
    <div className="marquee-row" aria-hidden={hidden || undefined}>
      {[...APPROACH, ...APPROACH].map((t, i) => <span key={i}>{t}.<span className="strip-dot" aria-hidden="true" /></span>)}
    </div>
  );
  return (
    <section className="intro-strip" aria-label="My approach">
      <span className="strip-label">MY APPROACH</span>
      <div className="marquee">{row(false)}{row(true)}</div>
    </section>
  );
}

function App() {
  useScrollReveal();
  useParallax();

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ApproachStrip />
        <About />
        <Education />
        <Projects />
        <Skills />
        <Certifications />
        <Contact />
      </main>
      <footer className="footer">
        <a href="#home" className="footer-brand" aria-label="Back to top">K.</a>
        <span>© {new Date().getFullYear()} Khadija Ben Abdelkader</span>
        <span>Designed in warm neutrals, built with React.</span>
      </footer>
      <BackToTop />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
