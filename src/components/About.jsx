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
            At ATAS, a trading software company, I do strategic partner
            management for incoming affiliate partners: vetting, onboarding, CPA, revenue share and hybrid terms, performance
            reviews, and reporting I automate with AI.
          </p>
          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: 16, fontSize: 15, textAlign: 'right' }}>
            Before that I ran marketing for the Ukrainian Association in Finland for a full year, working with
            partners such as the City of Helsinki and the Embassy of Ukraine. I created and ran a fundraising campaign
            that raised over €100,000, with MTV3 as media partner. I also hold a law degree and
            have worked on privacy and GDPR compliance.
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
