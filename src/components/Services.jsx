import React from 'react';
import { Globe, LayoutTemplate, Bug, MessageSquareCode, Zap, Shield } from 'lucide-react';

const SVCS = [
  {
    icon: Globe, iconCls: 'g', tagCls: 'g',
    tag: 'Full-Stack', sub: 'React · Next.js · Laravel',
    title: 'Web Development',
    desc: 'Website modern, cepat, dan scalable. Dari landing page UMKM sampai aplikasi web full-stack siap produksi.',
    wide: true, featured: true,
  },
  {
    icon: LayoutTemplate, iconCls: 'p', tagCls: 'n',
    tag: 'Desain Premium', sub: 'Konversi Tinggi',
    title: 'Landing Page UMKM',
    desc: 'Desain premium yang bikin calon pelanggan langsung percaya dan tertarik sama bisnis kamu.',
    wide: false, featured: false,
  },
  {
    icon: Bug, iconCls: 'b', tagCls: 'n',
    tag: 'Fix Cepat', sub: 'Error Handler',
    title: 'Debugging Code',
    desc: 'Error misterius, bug production, atau code yang nggak jalan — kita beresin sampe kelar.',
    wide: false, featured: false,
  },
  {
    icon: MessageSquareCode, iconCls: 'g', tagCls: 'g',
    tag: 'Akademik', sub: 'Mahasiswa Friendly',
    title: 'Konsultasi Tugas IT',
    desc: 'Algoritma, database, skripsi, project akhir — dikerjain sambil dijelasin biar kamu beneran ngerti.',
    wide: true, featured: true,
  },
  {
    icon: Zap, iconCls: 'p', tagCls: 'n',
    tag: 'Express', sub: '< 24 Jam',
    title: 'Fast Delivery',
    desc: 'Deadline mepet? Tetap bisa. Kita prioritaskan pengerjaan untuk kamu.',
    wide: false, featured: false,
  },
  {
    icon: Shield, iconCls: 'b', tagCls: 'n',
    tag: 'Dijamin', sub: 'Bebas Revisi',
    title: 'Garansi Revisi',
    desc: 'Setiap proyek ada garansi revisi. Tidak puas? Kita revisi sampai kamu puas.',
    wide: false, featured: false,
  },
];

const REVEAL = ['up','up','up','up','scale','scale'];
const DELAY  = ['100','200','250','150','300','350'];

export default function Services() {
  return (
    <section id="services" className="sec">
      <div className="sec-sep" />
      <div className="wrap">

        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'3.25rem' }}>
          <div data-reveal="fade">
            <span className="pill" style={{ marginBottom:'1.25rem', display:'inline-flex' }}>Layanan Kami</span>
          </div>
          <h2 className="h-section" data-reveal="up" data-delay="100" style={{ marginBottom:'.75rem' }}>
            Apa yang Bisa{' '}
            <span className="grad-text">Kita Handle</span>?
          </h2>
          <p data-reveal="up" data-delay="200" style={{
            color:'var(--c-text-2)', maxWidth:'500px', margin:'0 auto', fontSize:'.975rem', lineHeight:1.72
          }}>
            Semua kebutuhan IT kamu — dari website bisnis sampai tugas kuliah
            yang mepet deadline — bisa kita handle dengan hasil profesional.
          </p>
        </div>

        {/* Bento grid */}
        <div className="bento">
          {SVCS.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`b-card${s.wide ? ' bento-wide' : ''}${s.featured ? ' featured' : ''}`}
                data-reveal={REVEAL[i]}
                data-delay={DELAY[i]}
              >
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1.1rem' }}>
                  <div className={`b-icon ${s.iconCls}`}>
                    <Icon size={19} />
                  </div>
                  <span className={`b-tag ${s.tagCls}`}>{s.tag}</span>
                </div>
                <p className="b-sub">{s.sub}</p>
                <h3 className="h-card" style={{ color:'var(--c-text)', marginBottom:0 }}>{s.title}</h3>
                <p className="b-desc">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
