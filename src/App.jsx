import React, { useEffect } from 'react';
import Navbar   from './components/Navbar';
import Hero     from './components/Hero';
import Services from './components/Services';
import TechStack from './components/TechStack';
import Pricing  from './components/Pricing';
import Footer   from './components/Footer';

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]');
    const io  = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '-55px', threshold: 0.08 }
    );
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

export default function App() {
  useReveal();
  return (
    <div style={{ background: 'var(--c-bg)', minHeight: '100vh', color: 'var(--c-text)' }}>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TechStack />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
