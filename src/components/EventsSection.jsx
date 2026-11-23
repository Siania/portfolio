import { Link } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import GlassDivider from './GlassDivider';
import { eventProjects, marketingProjects, selectedProjectOrder } from '../data/projects';

const cards = selectedProjectOrder.map((slug) => eventProjects[slug] || marketingProjects[slug]);

/** Short gigs and volunteering, shown below the paid roles. */
export default function EventsSection({ asPage = false }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <>
      {!asPage && <GlassDivider />}
      <section id="events" ref={ref} className={isVisible ? 'visible' : ''}>
        <div className="reveal reveal-header">
          <div className="accent-line" style={{ background: 'var(--accent-events)' }} />
          <h2 className="section-title">Selected Projects &amp; Volunteering</h2>
          <p className="section-subtitle">Campaigns · Events · Design</p>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {cards.map((card) => (
            <Link
              key={card.slug}
              to={`/projects/${card.slug}`}
              className="glass-deep section-events reveal"
              style={{ padding: 0, borderRadius: 16, overflow: 'hidden', display: 'block', textDecoration: 'none', color: 'inherit' }}
            >
              <div style={{ width: '100%', height: 140, overflow: 'hidden' }}>
                <img src={card.image} alt={card.imageAlt} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
              <div style={{ padding: 20 }}>
                <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 16, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 4 }}>
                  {card.org}
                </h3>
                <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 10 }}>
                  {card.title} · {card.period}
                </p>
                <ul style={{ margin: 0, paddingLeft: 18, color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: 14 }}>
                  {card.summary.map((line) => <li key={line}>{line}</li>)}
                </ul>
                <p style={{ marginTop: 10, fontSize: 13, color: 'var(--accent-events)' }}>View project →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
