import React from 'react';
import { Check, Star, Zap, ArrowRight } from 'lucide-react';

const PLANS = [
  {
    icon: Star, iconColor: 'var(--c-text-2)',
    label: 'Paket UMKM',
    target: 'Untuk pebisnis & pemilik UMKM',
    price: 'Mulai 500rb',
    period: '/ proyek',
    badge: null,
    hot: false,
    reveal: 'left',
    features: [
      'Landing Page profesional',
      'Desain responsif (mobile-friendly)',
      'Form kontak / WhatsApp CTA',
      'SEO dasar & meta tag',
      'Integrasi Google Maps',
      'Gratis domain .my.id (1 tahun)',
      'Revisi hingga 3×',
      'Garansi support 30 hari',
    ],
    cta: 'Mulai Proyek',
  },
  {
    icon: Zap, iconColor: 'var(--c-green)',
    label: 'Paket Mahasiswa',
    target: 'Tugas kuliah & skripsi/TA',
    price: 'Mulai 75rb',
    period: '/ tugas',
    badge: '🔥 Paling Populer',
    hot: true,
    reveal: 'right',
    features: [
      'Pengerjaan tugas IT / coding',
      'Debugging & error fixing',
      'Penjelasan step-by-step',
      'Konsultasi WA / Discord',
      'Dokumentasi lengkap',
      'Revisi bebas sampai puas',
      'Pengiriman < 24 jam',
      'Anti-plagiat & clean code',
    ],
    cta: 'Konsultasi Sekarang',
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="sec">
      <div className="sec-sep" />
      <div className="wrap">

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'3.25rem' }}>
          <div data-reveal="fade">
            <span className="pill" style={{ marginBottom:'1.25rem', display:'inline-flex' }}>Harga Terjangkau</span>
          </div>
          <h2 className="h-section" data-reveal="up" data-delay="100" style={{ marginBottom:'.75rem' }}>
            Pilih Paket yang{' '}
            <span className="grad-text">Pas Buat Kamu</span>
          </h2>
          <p data-reveal="up" data-delay="200" style={{
            color:'var(--c-text-2)', maxWidth:'480px', margin:'0 auto', fontSize:'.975rem', lineHeight:1.72
          }}>
            Harga transparan, tidak ada biaya tersembunyi.
            Bayar setelah hasil oke!
          </p>
        </div>

        {/* Cards */}
        <div className="p-grid">
          {PLANS.map((plan, i) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.label}
                className={`p-card${plan.hot ? ' hot' : ''}`}
                data-reveal={plan.reveal}
                data-delay={i === 0 ? '100' : '200'}
              >
                {plan.badge && <div className="p-badge">{plan.badge}</div>}

                {/* Label */}
                <div style={{ display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'.3rem' }}>
                  <Icon size={15} color={plan.iconColor} />
                  <span style={{
                    fontSize:'.78rem', fontWeight:700,
                    color: plan.hot ? 'var(--c-green)' : 'var(--c-text-2)',
                    letterSpacing:'.02em'
                  }}>
                    {plan.label}
                  </span>
                </div>
                <p style={{ fontSize:'.78rem', color:'var(--c-text-3)' }}>{plan.target}</p>

                {/* Price */}
                <div className="p-price">{plan.price}</div>
                <span className="p-period">{plan.period}</span>

                <div className="p-divider" />

                {/* Features */}
                <ul className="p-features">
                  {plan.features.map(f => (
                    <li key={f} className="p-feat">
                      <div className="p-check">
                        <Check size={9} color="var(--c-green)" strokeWidth={3} />
                      </div>
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`btn ${plan.hot ? 'btn-g' : 'btn-o'}`}
                  style={{ display:'flex', justifyContent:'center' }}
                >
                  {plan.cta} <ArrowRight size={14} />
                </a>
              </div>
            );
          })}
        </div>

        <p data-reveal="fade" data-delay="300" style={{
          textAlign:'center', marginTop:'1.75rem',
          fontSize:'.78rem', color:'var(--c-text-3)'
        }}>
          Harga dapat berbeda tergantung kompleksitas. Konsultasi gratis untuk estimasi yang tepat!
        </p>
      </div>
    </section>
  );
}
