import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import { profile, languages } from '../data/profile';

export default function About() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <section id="about" ref={ref} className={isVisible ? 'visible' : ''}>
      <div className="reveal reveal-header">
        <h2 className="section-title">About</h2>
        <p className="section-subtitle">{profile.title}</p>
      </div>

      <div
        className="reveal about-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 48,
          alignItems: 'center',
          maxWidth: 960,
          margin: '0 auto',
        }}
      >
        <div>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: 15, textAlign: 'right' }}>
            I plan and run marketing that people actually respond to. As Marketing Coordinator at the Ukrainian
            Association in Finland I led social media, design and promotion for every event and campaign for a full
            year: Facebook reach grew 57% and Instagram reach more than fivefold, and campaigns with partners raised
            over €100,000.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: 15, textAlign: 'right' }}>
            Today I run partner strategy for incoming affiliates at ATAS, a trading software company: deal terms,
            onboarding, performance reviews and reporting I automate with AI. A law degree with privacy and GDPR
            practice means I build campaigns and partner programs that stay compliant.
          </p>
          <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: 0, fontSize: 14, textAlign: 'right' }}>
            {profile.location} · {languages.map((l) => `${l.name} (${l.level.toLowerCase()})`).join(', ')}
          </p>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="profile-photo-glass reveal">
            <div className="profile-photo-frame">
              <img src="/oksana-photo.png" alt="Oksana Kozhan" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
