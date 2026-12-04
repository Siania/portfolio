import { Link } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import { useContactModal } from '../context/ContactModalContext';
import GlassDivider from './GlassDivider';
import SectionCertifications from './CertificationsSection';

// Figures from Oksana's partner hub KPI snapshot, 2 Dec 2026. Own book only; no euro amounts or partner names.
const pendingResults = [
  { label: 'Book of 160+ affiliate partners', value: true },
  { label: 'Partner revenue in my book up 160%, Q4 2026 to date vs Q3: the highest growth of 4 managers', value: true },
  { label: 'First-sale rate of my new partners 16%, the highest on the team (team average 11%) since June 2026', value: true },
  { label: 'Sixteen new partners made their first sale in the last 90 days; 11 of 12 partners who sold in Q3 sold again in Q4', value: true },
];

const currentRole = {
  slug: 'atas',
  title: 'Partner Relations & Success Manager',
  org: 'ATAS',
  period: 'Feb 2026 – Present · Full-time contract',
  content: [
    ...pendingResults.filter((r) => r.value).map((r) => r.label),
    'Lead strategy for incoming affiliate partners, from application review and vetting to onboarding, so approved partners start sending traffic without back-and-forth',
    'Negotiate CPA, revenue share and hybrid terms partner by partner, moving top performers to better terms when their numbers justify it',
    'Run traffic quality and fraud checks, catching risky partners at onboarding instead of at payout',
    'Automated per-partner reporting with Claude Code, replacing manual weekly reports and freeing time for partner strategy',
    'Built the partnership management hub I run my partner book from daily: daily data refresh, KPI dashboard, partner prioritisation and a built-in Claude assistant. I built it to decide which partners get my time first; my book has the highest growth of 4 managers in Q4 to date',
    'Work with partners worldwide in English, Ukrainian and Russian',
  ],
  tags: ['Partner Strategy', 'Affiliate Program', 'Deal Structuring', 'Performance Analytics', 'AI Reporting'],
};

const lifecycle = [
  { stage: '01', title: 'Vet', desc: 'Incoming partners reviewed for audience fit, traffic quality, and compliance.' },
  { stage: '02', title: 'Onboard', desc: 'Tracking, creatives, and terms delivered clearly, so traffic starts fast.' },
  { stage: '03', title: 'Optimize', desc: 'Conversion and cost reviewed weekly; effort follows the data.' },
  { stage: '04', title: 'Grow', desc: 'Top performers moved to better terms when their numbers justify it.' },
];

const dealModels = [
  { name: 'CPA', desc: 'Predictable acquisition cost, ideal for testing new partners.' },
  { name: 'Revenue Share', desc: 'Long-term alignment; rewards customer quality over volume.' },
  { name: 'Hybrid', desc: 'Covers partner upfront cost while keeping retention shared.' },
];

const metrics = [
  'Conversion',
  'Acquisition cost',
  'Retention',
  'Traffic quality',
];

export default function PartnershipsSection({ asPage = false }) {
  const [ref, isVisible] = useRevealOnScroll();
  const { openContactForm } = useContactModal();

  const accent = 'var(--accent-partners)';

  return (
    <>
      {!asPage && <GlassDivider />}
      <section id="partnerships" ref={ref} className={isVisible ? 'visible' : ''}>
        <div className="reveal reveal-header">
          <div className="accent-line" style={{ background: accent }} />
          <h2 className="section-title">Business Development & Partnerships</h2>
          <p className="section-subtitle">Partner Strategy · Deal Structuring · Partner Growth</p>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Current role */}
          <Link
            to={`/projects/${currentRole.slug}`}
            className="glass-deep section-partners reveal"
            style={{ display: 'block', padding: 28, borderRadius: 16, marginBottom: 32, textDecoration: 'none', color: 'inherit' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
              <span className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 60%, transparent)` }}>
                Current role
              </span>
              <span style={{ background: '#fff', borderRadius: 10, padding: '10px 16px', display: 'inline-flex', border: '1px solid rgba(0, 0, 0, 0.08)' }}>
                <img src="/projects/atas/logo.png" alt="ATAS" style={{ height: 22, width: 'auto', display: 'block' }} />
              </span>
            </div>
            <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 4 }}>
              {currentRole.title} · {currentRole.org}
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16 }}>{currentRole.period}</p>
            <ul style={{ marginBottom: 16, paddingLeft: 20, color: 'var(--text-secondary)', lineHeight: 1.75 }}>
              {currentRole.content.map((line) => <li key={line}>{line}</li>)}
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {currentRole.tags.map((tag) => (
                <span key={tag} className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 50%, transparent)` }}>{tag}</span>
              ))}
            </div>
            <p style={{ marginTop: 14, fontSize: 13, color: accent }}>View role →</p>
          </Link>

          {/* Closing proof outside ATAS */}
          <Link
            to="/projects/young-fashion-show"
            className="glass-deep section-partners reveal"
            style={{ display: 'block', padding: 24, borderRadius: 16, marginTop: -16, marginBottom: 32, textDecoration: 'none', color: 'inherit' }}
          >
            <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 18, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 4 }}>
              Business Assistant & Partnerships Coordinator · Young Fashion Show
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 12 }}>Jan 2026</p>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.7, margin: 0 }}>
              Signed 3 sponsors in 2 weeks: selected the partners and drafted the partnership contracts.
            </p>
            <p style={{ marginTop: 12, fontSize: 13, color: accent, marginBottom: 0 }}>View project →</p>
          </Link>

          {/* Lifecycle */}
          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Partner Lifecycle
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
            {lifecycle.map((step) => (
              <div key={step.stage} className="glass-deep section-partners reveal" style={{ padding: 22, borderRadius: 16 }}>
                <p style={{ fontFamily: 'var(--font-numbers)', fontSize: 12, letterSpacing: '0.12em', color: accent, marginBottom: 8 }}>{step.stage}</p>
                <h4 style={{ fontFamily: 'var(--font-accent)', fontSize: 15, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 8 }}>{step.title}</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
              </div>
            ))}
          </div>

          {/* Commercial models */}
          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Commercial Models
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16, marginBottom: 32 }}>
            {dealModels.map((model) => (
              <div key={model.name} className="glass-deep section-partners reveal" style={{ padding: 22, borderRadius: 16 }}>
                <h4 style={{ fontFamily: 'var(--font-accent)', fontSize: 16, fontWeight: 600, letterSpacing: '0.06em', color: accent, marginBottom: 8 }}>{model.name}</h4>
                <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{model.desc}</p>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Metrics
          </h3>
          <div className="glass reveal" style={{ padding: 24, borderRadius: 16, marginBottom: 32 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
              {metrics.map((m) => (
                <span key={m} className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 50%, transparent)` }}>{m}</span>
              ))}
            </div>
          </div>

          {/* Compliance edge */}
          <div className="glass-deep section-partners reveal" style={{ padding: 28, borderRadius: 16, marginBottom: 32 }}>
            <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 18, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 8 }}>
              Compliance Built In
            </h3>
            <p style={{ fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.75, marginBottom: 14 }}>
              A law degree and privacy-law practice behind every partner decision: risk caught at onboarding, not at audit.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {['GDPR', 'Contracts & DPAs', 'Partner vetting', 'Fraud checks'].map((tag) => (
                <span key={tag} className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 50%, transparent)` }}>{tag}</span>
              ))}
            </div>
          </div>

          <div
            role="button"
            tabIndex={0}
            onClick={openContactForm}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openContactForm()}
            className="glass reveal"
            style={{
              padding: 28,
              borderRadius: 16,
              border: `2px solid color-mix(in srgb, ${accent} 50%, transparent)`,
              backgroundColor: `color-mix(in srgb, ${accent} 12%, transparent)`,
              textAlign: 'center',
              cursor: 'pointer',
              maxWidth: 320,
              margin: '0 auto',
            }}
          >
            <p style={{ fontSize: 15, color: 'var(--text-primary)', fontWeight: 600 }}>Discuss a partnership role</p>
            <p style={{ fontSize: 13, color: accent, marginTop: 6 }}>Get in touch →</p>
          </div>
        </div>
        <SectionCertifications area="partnerships" accent="var(--accent-partners)" />
      </section>
    </>
  );
}
