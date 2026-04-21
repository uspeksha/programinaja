import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { label: 'Layanan',    href: '#services' },
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Harga',      href: '#pricing' },
  { label: 'Kontak',     href: '#contact' },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen]   = useState(false);

  useEffect(() => {
    const fn = () => setSolid(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <div className="nav-inner">
        <a href="#" className="nav-logo">
          <div className="logo-dot" />
          PrograminAja
        </a>

        <nav>
          <ul className="nav-links">
            {LINKS.map(l => (
              <li key={l.label}>
                <a href={l.href} className="nav-a">{l.label}</a>
              </li>
            ))}
            <li>
              <a href="#contact" className="nav-cta">Hubungi Kami</a>
            </li>
          </ul>
        </nav>

        <button className="nav-burger" onClick={() => setOpen(p => !p)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="nav-mob">
          {LINKS.map(l => (
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
          ))}
          <a href="#contact" className="btn btn-g" onClick={() => setOpen(false)}
            style={{ display:'flex', marginTop:'1rem', justifyContent:'center' }}>
            Hubungi Kami
          </a>
        </div>
      )}
    </header>
  );
}
