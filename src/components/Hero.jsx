import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import { track } from '@vercel/analytics';
import { profile, languages, partners } from '../data/profile';

const ctaStyle = {
  display: 'inline-block',
  padding: '14px 32px',
  fontFamily: 'var(--font-accent)',
  fontWeight: 600,
  letterSpacing: '0.08em',
  color: 'inherit',
  background: 'none',
  border: '1px solid color-mix(in srgb, var(--accent-neutral) 50%, transparent)',
  boxShadow: '0 0 24px color-mix(in srgb, var(--accent-neutral) 25%, transparent)',
  cursor: 'pointer',
  textDecoration: 'none',
};

export default function Hero({ ctaText = 'Explore My Work ↓', onCtaClick }) {
  const workingLanguages = languages.filter((l) => l.level !== 'Learning').length;
  const [ref, isVisible] = useRevealOnScroll({ threshold: 0.2 });

  return (
    <section
      id="hero"
      ref={ref}
      className={`hero-section ${isVisible ? 'visible' : ''}`}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '140px 24px 80px',
      }}
    >
      <h1
        className="reveal reveal-header"
        style={{
          fontFamily: 'var(--font-accent)',
          fontSize: 'clamp(2.75rem, 9vw, 4.5rem)',
          fontWeight: 700,
          marginBottom: 16,
          lineHeight: 1.08,
        }}
      >
        <span>Oksana</span>{' '}
        <span>Kozhan</span>
      </h1>

      <p
        className="reveal reveal-header"
        style={{
          fontSize: 'clamp(1.1rem, 2.8vw, 1.5rem)',
          fontFamily: 'var(--font-accent)',
          fontWeight: 600,
          letterSpacing: '0.04em',
          marginBottom: 16,
        }}
      >
        {profile.title}
      </p>

      <p
        className="reveal"
        style={{
          maxWidth: 560,
          fontSize: 16,
          color: 'var(--text-secondary)',
          lineHeight: 1.7,
          marginBottom: 12,
        }}
      >
        Partner strategy, deal terms and partner growth across {workingLanguages} languages, backed by marketing
        results and a law degree.
      </p>

      <p className="reveal" style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 28 }}>
        {profile.location}
      </p>

      <div
        className="reveal"
        style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 40 }}
      >
        {['Business Development', 'Partnerships', 'Deal Structuring', 'Partner Growth', 'Marketing'].map((tag) => (
          <span key={tag} className="glass pill tag-chip" style={{ padding: '8px 18px' }}>
            {tag}
          </span>
        ))}
      </div>

      <div className="reveal" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button type="button" onClick={onCtaClick} className="glass pill" style={ctaStyle}>
          {ctaText}
        </button>
        <a href={profile.cv} download className="glass pill" style={ctaStyle} onClick={() => track('cv_download', { from: 'hero' })}>
          Download CV (PDF)
        </a>
      </div>

      {/* Stats row: partner figures from Oksana's hub KPI snapshot (2 Dec 2026); €100,000+ confirmed by Oksana */}
      <div
        className="reveal"
        style={{ display: 'flex', gap: 24, marginTop: 64, flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {[
          { value: '+160%', label: 'Partner revenue, Q4 to date vs Q3 · #1 of 4 managers' },
          { value: '16%', label: 'First-sale rate of new partners (team avg 11%)' },
          { value: '€100,000+', label: 'Raised in one campaign, with MTV3' },
          { value: String(workingLanguages), label: 'Working languages' },
        ].map((stat) => (
          <div key={stat.label} className="glass glass-deep" style={{ padding: '20px 32px', borderRadius: 16 }}>
            <div style={{ fontFamily: 'var(--font-numbers)', fontSize: '2rem', fontWeight: 600, letterSpacing: '0.06em', marginBottom: 6 }}>
              {stat.value}
            </div>
            <div style={{ fontFamily: 'var(--font-accent)', fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      {/* Partners: headline proof for the business development positioning */}
      <div className="reveal glass glass-deep" style={{ marginTop: 32, padding: '24px 28px', borderRadius: 16, maxWidth: 900 }}>
        <div style={{ fontFamily: 'var(--font-accent)', fontSize: 12, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 14 }}>
          Partners on campaigns and events I ran · Ukrainian Association in Finland, 2024–2025
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
          {partners.map((p) => (
            <span key={p} className="tag-chip" style={{ padding: '6px 14px' }}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
