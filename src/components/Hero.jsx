import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import { profile, languages } from '../data/profile';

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
        Marketing, partner growth and campaigns across {languages.length} languages — backed by a law degree in
        privacy &amp; compliance.
      </p>

      <p className="reveal" style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 8 }}>
        {profile.location}
      </p>
      <p className="reveal" style={{ fontSize: 15, fontWeight: 600, marginBottom: 28 }}>
        {profile.availability}
      </p>

      <div
        className="reveal"
        style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginBottom: 40 }}
      >
        {['Performance Marketing', 'Partner & Affiliate Growth', 'Social Media & Content', 'Influencer & UGC', 'Analytics'].map((tag) => (
          <span key={tag} className="glass pill tag-chip" style={{ padding: '8px 18px' }}>
            {tag}
          </span>
        ))}
      </div>

      <div className="reveal" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
        <button type="button" onClick={onCtaClick} className="glass pill" style={ctaStyle}>
          {ctaText}
        </button>
        <a href={profile.cv} download className="glass pill" style={ctaStyle}>
          Download CV (PDF)
        </a>
      </div>

      {/* Stats row: figures from Meta Business Suite, 20 May 2024 – 22 Mar 2025 */}
      <div
        className="reveal"
        style={{ display: 'flex', gap: 24, marginTop: 64, flexWrap: 'wrap', justifyContent: 'center' }}
      >
        {[
          { value: '1.9M', label: 'Facebook views driven' },
          { value: '+57%', label: 'Facebook reach, year on year' },
          { value: '€100,000+', label: 'Raised through campaigns & partners' },
          { value: String(languages.length), label: 'Working languages' },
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
    </section>
  );
}
