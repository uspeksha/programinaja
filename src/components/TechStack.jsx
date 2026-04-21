import React from 'react';
import { ArrowRight } from 'lucide-react';

const TECHS = [
  { name: 'React',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Next.js',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg', invert: true },
  { name: 'TypeScript', src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
  { name: 'Tailwind',   src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Laravel',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg' },
  { name: 'Node.js',    src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Python',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'MySQL',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'Figma',      src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Docker',     src: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
];

// Duplicate for seamless loop
const DOUBLED = [...TECHS, ...TECHS];

export default function TechStack() {
  return (
    <section id="techstack" className="sec">
      <div className="sec-sep" />
      <div className="wrap" style={{ marginBottom: '3rem' }}>
        <div style={{ textAlign:'center', marginBottom:'3.25rem' }}>
          <div data-reveal="fade">
            <span className="pill" style={{ marginBottom:'1.25rem', display:'inline-flex' }}>Tech Stack</span>
          </div>
          <h2 className="h-section" data-reveal="up" data-delay="100" style={{ marginBottom:'.75rem' }}>
            Tools yang{' '}
            <span className="grad-text">Beneran Dipakai</span>
          </h2>
          <p data-reveal="up" data-delay="200" style={{
            color:'var(--c-text-2)', maxWidth:'450px', margin:'0 auto', fontSize:'.975rem', lineHeight:1.72
          }}>
            Bukan teknologi jadul — stack yang juga dipakai
            perusahaan-perusahaan besar di industri.
          </p>
        </div>
      </div>

      {/* Auto-scrolling marquee */}
      <div className="marquee-wrap" data-reveal="fade" data-delay="100">
        <div className="marquee-row">
          {DOUBLED.map((t, i) => (
            <div key={i} className="t-chip">
              <img
                src={t.src}
                alt={t.name}
                style={{ filter: t.invert ? 'invert(1)' : 'none' }}
              />
              <span>{t.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Callout box */}
      <div className="wrap" style={{ marginTop:'3rem' }}>
        <div
          data-reveal="scale"
          data-delay="200"
          style={{
            background: 'linear-gradient(135deg, rgba(0,230,118,.06) 0%, rgba(79,141,255,.06) 100%)',
            border: '1px solid rgba(255,255,255,.08)',
            borderRadius: '16px',
            padding: '1.6rem 2rem',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <p style={{
              fontFamily: 'var(--font-h)',
              fontSize: '1.05rem',
              fontWeight: 700,
              color: 'var(--c-text)',
              marginBottom: '.2rem',
            }}>
              Selalu update sama teknologi terbaru
            </p>
            <p style={{ fontSize: '.855rem', color: 'var(--c-text-2)' }}>
              Kami terus belajar biar kamu dapat hasil yang tidak ketinggalan zaman.
            </p>
          </div>
          <a href="#contact" className="btn btn-g" style={{ flexShrink:0 }}>
            Diskusi Tech Stack <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
