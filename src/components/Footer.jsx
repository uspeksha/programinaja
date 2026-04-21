import React from 'react';
import { ArrowRight, Code2, MessageCircle, Send, Mail, Globe, Link } from 'lucide-react';

const SOCIAL = [
  { icon: MessageCircle, label: 'WhatsApp',  href: 'https://wa.me/6281234567890',       hover: '#25D366' },
  { icon: Globe,         label: 'Instagram', href: 'https://instagram.com/programinaja', hover: '#E1306C' },
  { icon: Send,          label: 'Telegram',  href: 'https://t.me/programinaja',          hover: '#2CA5E0' },
  { icon: Link,          label: 'GitHub',    href: 'https://github.com/programinaja',    hover: '#f0f4ff' },
  { icon: Mail,          label: 'Email',     href: 'mailto:hello@programinaja.dev',       hover: '#00e676' },
];

const NAVLINKS = [
  { label: 'Layanan',    href: '#services' },
  { label: 'Tech Stack', href: '#techstack' },
  { label: 'Harga',      href: '#pricing' },
  { label: 'Kontak',     href: '#contact' },
];

export default function Footer() {
  return (
    <footer id="contact" style={{ position:'relative', paddingTop:'7rem', paddingBottom:'2.5rem' }}>
      <div className="sec-sep" />

      {/* CTA Banner */}
      <div className="wrap" style={{ marginBottom:'5rem' }}>
        <div className="footer-cta" data-reveal="scale" data-delay="100">
          <div style={{ position:'relative', zIndex:1 }}>
            <span className="pill" style={{ marginBottom:'1.5rem', display:'inline-flex' }}>Siap Mulai?</span>
            <h2 className="h-section" style={{ color:'var(--c-text)', marginBottom:'1rem' }}>
              Yuk, Mulai{' '}
              <span className="grad-text">Ngoding Bareng!</span>
            </h2>
            <p style={{
              color:'var(--c-text-2)', maxWidth:'420px',
              margin:'0 auto 2rem', fontSize:'.975rem', lineHeight:1.75
            }}>
              Satu pesan WhatsApp dan kita langsung bahas proyekmu.
              Konsultasi pertama gratis — no pressure.
            </p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noreferrer"
              className="btn btn-g"
              style={{ display:'inline-flex' }}
            >
              Chat di WhatsApp <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>

      {/* Footer grid */}
      <div className="wrap">
        <div className="footer-grid">

          {/* Brand */}
          <div data-reveal="up" data-delay="100">
            <a href="#" style={{ textDecoration:'none', display:'inline-flex', alignItems:'center', gap:'.55rem', marginBottom:'1rem' }}>
              <div style={{
                width:32, height:32, borderRadius:9,
                background:'var(--c-green)', display:'flex', alignItems:'center', justifyContent:'center',
                boxShadow:'0 0 12px rgba(0,230,118,.35)'
              }}>
                <Code2 size={16} color="#07080e" strokeWidth={2.5} />
              </div>
              <span style={{
                fontFamily:'var(--font-h)', fontWeight:800, fontSize:'1.05rem',
                color:'var(--c-text)', letterSpacing:'-.02em'
              }}>
                PrograminAja
              </span>
            </a>
            <p style={{ fontSize:'.855rem', color:'var(--c-text-3)', lineHeight:1.75, maxWidth:'280px', marginBottom:'1.1rem' }}>
              Jasa IT sat set buat UMKM dan mahasiswa. Kode bersih, hasil paten, harga bersahabat.
            </p>
            <p style={{ fontSize:'.82rem', color:'var(--c-green)', fontStyle:'italic' }}>
              "Ngoding simpel, hasil paten."
            </p>
          </div>

          {/* Quick links */}
          <div data-reveal="up" data-delay="200">
            <h4 className="footer-head">Navigasi</h4>
            <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:'.6rem' }}>
              {NAVLINKS.map(l => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    style={{ fontSize:'.855rem', color:'var(--c-text-3)', textDecoration:'none', transition:'color .2s' }}
                    onMouseEnter={e => e.target.style.color='var(--c-green)'}
                    onMouseLeave={e => e.target.style.color='var(--c-text-3)'}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div data-reveal="up" data-delay="300">
            <h4 className="footer-head">Hubungi Kami</h4>
            <div style={{ display:'flex', flexDirection:'column', gap:'.7rem' }}>
              {SOCIAL.map(({ icon: Icon, label, href, hover }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display:'inline-flex', alignItems:'center', gap:'.55rem', fontSize:'.855rem', color:'var(--c-text-3)', textDecoration:'none', transition:'color .2s' }}
                  onMouseEnter={e => e.currentTarget.style.color=hover}
                  onMouseLeave={e => e.currentTarget.style.color='var(--c-text-3)'}
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          data-reveal="fade"
          style={{
            paddingTop:'1.75rem',
            display:'flex', flexWrap:'wrap', gap:'.5rem',
            justifyContent:'space-between', alignItems:'center'
          }}
        >
          <p style={{ fontSize:'.75rem', color:'var(--c-text-3)' }}>
            © {new Date().getFullYear()} PrograminAja. All rights reserved.
          </p>
          <p style={{ fontSize:'.75rem', color:'var(--c-text-3)' }}>
            Built with ❤️ · React · Vite
          </p>
        </div>
      </div>
    </footer>
  );
}
