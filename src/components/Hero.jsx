import React from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';

function CodeWindow() {
  return (
    <div style={{ position: 'relative' }}>
      <div className="code-box" style={{ animation: 'float 5s ease-in-out infinite' }}>
        <div className="code-bar">
          <div className="dot" style={{ background: '#ff5f57' }} />
          <div className="dot" style={{ background: '#febc2e' }} />
          <div className="dot" style={{ background: '#28c840' }} />
          <span style={{ marginLeft: '.5rem', fontSize: '.68rem', color: '#3d4555', fontFamily: 'monospace' }}>
            ~/programinaja/main.jsx
          </span>
        </div>
        <div className="code-content">
          <span className="cc">// 🚀 Sat set, langsung jadi</span>
          <span>&nbsp;</span>
          <span>
            <span className="ck">const </span>
            <span className="cv">proyek</span>
            <span style={{color:'#8b949e'}}> = {'{'}</span>
          </span>
          <span>
            <span style={{color:'#8b949e'}}>{'  '}</span>
            <span className="cv">stack</span>
            <span style={{color:'#8b949e'}}>: </span>
            <span className="cs">"React & Next.js"</span>
            <span style={{color:'#8b949e'}}>,</span>
          </span>
          <span>
            <span style={{color:'#8b949e'}}>{'  '}</span>
            <span className="cv">harga</span>
            <span style={{color:'#8b949e'}}>: </span>
            <span className="cn">"Mulai 75rb"</span>
            <span style={{color:'#8b949e'}}>,</span>
          </span>
          <span>
            <span style={{color:'#8b949e'}}>{'  '}</span>
            <span className="cv">deadline</span>
            <span style={{color:'#8b949e'}}>: </span>
            <span className="cn">"&lt; 24 jam"</span>
            <span style={{color:'#8b949e'}}>,</span>
          </span>
          <span>
            <span style={{color:'#8b949e'}}>{'  '}</span>
            <span className="cv">revisi</span>
            <span style={{color:'#8b949e'}}>: </span>
            <span className="cn">Infinity</span>
            <span style={{color:'#8b949e'}}>,</span>
          </span>
          <span style={{color:'#8b949e'}}>{'}'}</span>
          <span>&nbsp;</span>
          <span>
            <span className="cf">kirimProyek</span>
            <span style={{color:'#8b949e'}}>(proyek)</span>
            <span className="cn"> ✓</span>
          </span>
        </div>
      </div>

      {/* floating badges */}
      <div className="float-badge" style={{ top: '-18px', right: '-18px' }}>
        <span style={{ width:8, height:8, borderRadius:'50%', background:'#00e676', boxShadow:'0 0 6px #00e676', display:'inline-block' }} />
        Live Projects
      </div>
      <div className="float-badge" style={{ bottom: '-18px', left: '-10px' }}>
        ⭐ 5.0 Rating
      </div>

      <style>{`
        @keyframes float {
          0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)}
        }
      `}</style>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />

      <div className="wrap" style={{ width:'100%', paddingTop:'2rem', paddingBottom:'5rem', position:'relative' }}>
        <div className="hero-inner">

          {/* Left */}
          <div>
            <div data-reveal="fade" style={{ marginBottom:'1.5rem' }}>
              <span className="pill">Jasa IT Sat Set · Clean Code</span>
            </div>

            <h1 className="h-display" data-reveal="up" data-delay="100" style={{ marginBottom:'1.25rem' }}>
              Solusi IT buat{' '}
              <span className="grad-text">UMKM</span>
              {' '}&amp;{' '}
              <span className="grad-text">Mahasiswa</span>
              .
            </h1>

            <p data-reveal="up" data-delay="200" style={{
              fontSize:'1.025rem', color:'var(--c-text-2)',
              lineHeight:1.78, maxWidth:'460px', marginBottom:'2rem'
            }}>
              Website profesional, tugas IT selesai,
              bug dibereskan — dengan teknologi terkini
              dan harga yang <strong style={{color:'var(--c-text)',fontWeight:600}}>masuk akal</strong>.
            </p>

            <div className="hero-actions" data-reveal="up" data-delay="300"
              style={{ display:'flex', gap:'.75rem', flexWrap:'wrap', marginBottom:'2.75rem' }}>
              <a href="#contact" className="btn btn-g">
                Konsultasi Gratis <ArrowRight size={15} />
              </a>
              <a href="#services" className="btn btn-o">
                Lihat Layanan
              </a>
            </div>

            <div className="hero-stats" data-reveal="fade" data-delay="400">
              <div>
                <div className="stat-n">50+</div>
                <div className="stat-l">Klien puas</div>
              </div>
              <div className="stat-sep" />
              <div>
                <div className="stat-n">⭐ 5.0</div>
                <div className="stat-l">Rating</div>
              </div>
              <div className="stat-sep" />
              <div>
                <div className="stat-n">&lt;24j</div>
                <div className="stat-l">Respon cepat</div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="hero-right" style={{ display:'flex', justifyContent:'center' }} data-reveal="left" data-delay="200">
            <CodeWindow />
          </div>
        </div>

        {/* scroll hint */}
        <div style={{
          position:'absolute', bottom:'-3rem', left:'50%', transform:'translateX(-50%)',
          display:'flex', flexDirection:'column', alignItems:'center', gap:'.25rem',
          opacity:.25, animation:'hint 2.5s ease-in-out infinite'
        }}>
          <span style={{ fontSize:'.6rem', letterSpacing:'.12em', color:'var(--c-text-3)' }}>SCROLL</span>
          <ChevronDown size={13} color="var(--c-text-3)" />
        </div>
      </div>

      <style>{`
        @keyframes hint { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(7px)} }
      `}</style>
    </section>
  );
}
