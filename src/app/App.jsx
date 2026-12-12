import React, { useEffect } from 'react';
import { BrowserRouter as Router, useLocation } from 'react-router-dom';
import AppProviders from './providers';
import AppRoutes from './router';

const REVEAL_SELECTOR = [
  'main > section',
  '.hp-service-card',
  '.hp-why-badge-item',
  '.ap-p-card',
  '.ap-step',
  '.ap-tech-item',
  '.sp-card',
  '.cp-info-card',
  '.cp-form-card',
  '.mad-feat-card',
  '.mad-step',
  '.mad-proj-card',
  '.mad-tech-card',
  '.mad-cta-card',
].join(', ');

const ScrollRevealManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (!elements.length) return undefined;

    elements.forEach((el, idx) => {
      el.classList.remove('sr-visible');
      el.classList.add('sr-reveal');
      if (!el.matches('main > section')) {
        el.style.transitionDelay = `${(idx % 6) * 55}ms`;
      } else {
        el.style.transitionDelay = '0ms';
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sr-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [pathname]);

  return null;
};

function App() {
  return (
    <AppProviders>
      <Router>
        <ScrollRevealManager />
        <AppRoutes />
      </Router>
    </AppProviders>
  );
}

export default App;
