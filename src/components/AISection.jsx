import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import GlassDivider from './GlassDivider';
import SectionCertifications from './CertificationsSection';

const useCases = [
  { title: 'Partner reporting', desc: 'Performance exports turned into per-partner summaries automatically.' },
  { title: 'Partner communication', desc: 'Personalised outreach drafted from each partner’s own numbers.' },
  { title: 'Performance analysis', desc: 'Segmentation and anomaly detection across geo, source, and cohort.' },
  { title: 'Content & creatives', desc: 'First drafts and localisation at speed, edited to brand standard.' },
  { title: 'Compliance checks', desc: 'First-pass review of terms and creatives against a defined checklist.' },
  { title: 'Team enablement', desc: 'Documented workflows that shorten onboarding for new managers.' },
];

const principles = ['Automate the real bottleneck', 'Human review before anything ships', 'Data kept inside sanctioned tools', 'Measured in hours returned'];

const stack = ['Claude', 'Claude Code', 'ChatGPT', 'Google Analytics 4', 'Meta Business Suite', 'Notion', 'Microsoft 365'];

export default function AISection({ asPage = false }) {
  const [ref, isVisible] = useRevealOnScroll();
  const accent = 'var(--accent-ai)';

  return (
    <>
      {!asPage && <GlassDivider />}
      <section id="ai" ref={ref} className={isVisible ? 'visible' : ''}>
        <div className="reveal reveal-header">
          <div className="accent-line" style={{ background: accent }} />
          <h2 className="section-title">AI & Process Optimization</h2>
          <p className="section-subtitle">Automating the work that shouldn&rsquo;t need a human</p>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="glass-deep section-ai reveal" style={{ padding: 28, borderRadius: 16, marginBottom: 32 }}>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>
              Reporting, repetitive outreach, and manual checks take most of a partner team&rsquo;s week. I build AI-assisted
              workflows that absorb them — returning the time to partner strategy and negotiation.
            </p>
          </div>

          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Applied To
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
            {useCases.map((uc) => (
              <div key={uc.title} className="glass-deep section-ai reveal" style={{ padding: 22, borderRadius: 16 }}>
                <h4 style={{ fontFamily: 'var(--font-accent)', fontSize: 15, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 8 }}>{uc.title}</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{uc.desc}</p>
              </div>
            ))}
          </div>

          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Principles
          </h3>
          <div className="glass reveal" style={{ padding: 24, borderRadius: 16, marginBottom: 32 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {principles.map((p) => (
                <span key={p} className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 50%, transparent)` }}>{p}</span>
              ))}
            </div>
          </div>

          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Stack
          </h3>
          <div className="glass reveal" style={{ padding: 24, borderRadius: 16 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
              {stack.map((t) => (
                <span key={t} className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 50%, transparent)` }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
        <SectionCertifications area="ai" accent="var(--accent-ai)" />
      </section>
    </>
  );
}
