import React, { useEffect, useState } from 'react';
import './App.css';
import StarfieldBackground from './components/StarfieldBackground';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const revealTargets = document.querySelectorAll('main section[id]:not(#hero)');

    revealTargets.forEach((el) => el.classList.add('reveal'));

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((section) => navObserver.observe(section));
    revealTargets.forEach((target) => revealObserver.observe(target));

    return () => {
      navObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="app-wrapper">
      <StarfieldBackground />

      {/* WCAG Skip to Main Content Link for Keyboard and Screen Reader users */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="site-header" role="banner">
        <div className="nav-container">
          <a href="#hero" className="nav-brand" aria-label="Home - Michael Angelo Angeles">
            <span className="brand-monogram">MA</span>
            <span className="brand-dot" aria-label="Available for projects"></span>
          </a>

          <nav className="nav-links" aria-label="Main Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'active' : ''}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="nav-cta-btn">
            Connect
          </a>
        </div>
      </header>

      <main id="main-content" role="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="container footer-content">
          <div className="footer-left">
            <span className="footer-name">Michael Angelo Angeles</span>
            <span className="footer-divider" aria-hidden="true">•</span>
            <span className="footer-role">IT Student & Developer</span>
          </div>
          <div className="footer-right">
            <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
