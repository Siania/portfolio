import { Link } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import { useContactModal } from '../context/ContactModalContext';
import GlassDivider from './GlassDivider';
import { uysRole, uysMetrics, uysPendingMetrics, uysBullets, uysEvents, uysPartners, uysProof } from '../data/uys';
import SectionCertifications from './CertificationsSection';

const marketingTypes = {
  posterDesign: {
    title: 'Poster Design',
    subtitle: 'Event & film promotional materials',
    posters: [
      { name: 'Soldiers of Song', event: 'Film screening', date: '27.04', venue: 'Cinema Orion, Helsinki', tagline: 'Music is our answer to the darkness' },
      { name: 'Ukrainalaisen Elokuvan Päivät', event: 'Ukrainian Film Days', date: '7–10.11.2024', venue: 'Cinema Orion, Helsinki' },
      { name: 'Shchedryk', event: 'Ukrainian Shchedryk Youth Choir concert', date: '20.11', venue: 'Helsinki Cathedral' },
      { name: 'The Rainbow / Raiduha', event: 'Film screening', date: '10.11', venue: 'Cinema Orion, Helsinki' },
    ],
  },
};

const tools = [
  'Google Analytics 4',
  'Google Ads',
  'Meta Business Suite',
  'Canva',
  'Figma',
  'Mailchimp',
  'SEMrush',
  'Jira',
  'Trello',
  'Notion',
  'Microsoft 365',
  'ChatGPT',
  'Claude',
  'Claude Code',
];

function SubsectionHeader({ title, subtitle, first }) {
  return (
    <div style={{ marginTop: first ? 0 : 40, marginBottom: 16 }}>
      <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', color: 'var(--text-primary)', marginBottom: 4 }}>
        {title}
      </h3>
      {subtitle && (
        <p style={{ fontSize: 13, color: 'var(--text-muted)', letterSpacing: '0.04em' }}>{subtitle}</p>
      )}
    </div>
  );
}

export default function MarketingSection({ asPage = false }) {
  const [ref, isVisible] = useRevealOnScroll();
  const { openContactForm } = useContactModal();

  return (
    <>
      {!asPage && <GlassDivider />}
      <section id="marketing" ref={ref} className={isVisible ? 'visible' : ''}>
        <div className="reveal reveal-header">
          <div className="accent-line" style={{ background: 'var(--accent-marketing)' }} />
          <h2 className="section-title">Marketing</h2>
          <p className="section-subtitle">Performance · Social Media · Campaigns · Design</p>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Marketing Coordinator — lead experience entry */}
          <div className="glass-deep section-marketing reveal" style={{ padding: 28, borderRadius: 16, marginBottom: 32 }}>
            <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 4 }}>
              {uysRole.title} · {uysRole.org}
            </h3>
            <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 20 }}>
              {uysRole.orgEn} · {uysRole.location} · {uysRole.period}
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12, marginBottom: 20 }}>
              {[
                ...uysMetrics,
                ...[
                  uysPendingMetrics.followerGrowth && { value: uysPendingMetrics.followerGrowth, label: 'Followers' },
                  uysPendingMetrics.eventAttendance && { value: uysPendingMetrics.eventAttendance, label: 'Event attendance' },
                  uysPendingMetrics.creatorsInNetwork && { value: uysPendingMetrics.creatorsInNetwork, label: 'Creators in network' },
                ].filter(Boolean),
              ].map((m) => (
                <div key={m.label} className="glass" style={{ padding: '14px 16px', borderRadius: 12 }}>
                  <div style={{ fontFamily: 'var(--font-numbers)', fontSize: 22, fontWeight: 600, color: 'var(--accent-marketing)' }}>{m.value}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>{m.label}</div>
                </div>
              ))}
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16 }}>
              Meta Business Suite, 20 May 2024 – 22 Mar 2025 vs the previous year.
            </p>
            <ul style={{ marginBottom: 16, paddingLeft: 20, color: 'var(--text-secondary)', lineHeight: 1.7 }}>
              {uysBullets.map((line) => <li key={line}>{line}</li>)}
            </ul>
            {uysEvents.length > 0 && (
              <>
                <h4 style={{ fontFamily: 'var(--font-accent)', fontSize: 15, fontWeight: 600, letterSpacing: '0.04em', margin: '20px 0 10px' }}>Events &amp; campaigns marketed</h4>
                <ul style={{ marginBottom: 16, paddingLeft: 20, color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: 14 }}>
                  {uysEvents.map((e) => (
                    <li key={e.name}>
                      <strong style={{ color: 'var(--text-primary)' }}>{e.name}</strong>
                      {e.date && ` · ${e.date}`}{e.venue && ` · ${e.venue}`}
                    </li>
                  ))}
                </ul>
              </>
            )}
            {uysPartners.length > 0 && (
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: 16 }}>
                <strong style={{ color: 'var(--text-primary)' }}>Partners: </strong>{uysPartners.join(' · ')}
              </p>
            )}
            {uysProof.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 20 }}>
                {uysProof.map((p) => (
                  <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer" className="tag-chip" style={{ textDecoration: 'none', color: 'inherit', borderColor: 'color-mix(in srgb, var(--accent-marketing) 50%, transparent)' }}>
                    {p.label} ↗
                  </a>
                ))}
              </div>
            )}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
              {[
                { to: '/projects/nordic-summit', img: '/projects/nordic-summit/group-hall.png', name: 'Nordic Ukraine Advocacy Summit' },
                { to: '/projects/kamina-kerays', img: '/projects/kamina-kerays/campaign.png', name: 'Kamiina Keräys campaign' },
              ].map((p) => (
                <Link key={p.to} to={p.to} className="glass" style={{ display: 'flex', alignItems: 'center', gap: 14, borderRadius: 12, overflow: 'hidden', textDecoration: 'none', color: 'inherit' }}>
                  <div style={{ width: 96, flexShrink: 0, aspectRatio: '16/9', overflow: 'hidden' }}>
                    <img src={p.img} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  </div>
                  <div style={{ padding: '10px 14px 10px 0', flex: 1 }}>
                    <strong style={{ fontSize: 14, display: 'block' }}>{p.name}</strong>
                    <span style={{ fontSize: 12, color: 'var(--accent-marketing)' }}>View project →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Poster Design — Designs showcase */}
          <SubsectionHeader title={marketingTypes.posterDesign.title} subtitle={marketingTypes.posterDesign.subtitle} />
          <div className="glass-deep section-marketing reveal" style={{ padding: 0, borderRadius: 16, marginBottom: 24, overflow: 'hidden' }}>
            <img
              src="/poster-designs.png"
              alt="Poster design portfolio: Soldiers of Song, Ukrainian Film Days, Shchedryk concert, The Rainbow"
              style={{ width: '100%', display: 'block' }}
            />
            <div style={{ padding: 24 }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
                {marketingTypes.posterDesign.posters.map((p) => (
                  <div key={p.name} style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                    <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: 4 }}>{p.name}</strong>
                    <span style={{ color: 'var(--text-muted)' }}>{p.event}</span>
                    <br />
                    <span>{p.date} · {p.venue}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SubsectionHeader title="Tools" />
          <div className="glass reveal" style={{ padding: 24, borderRadius: 16, marginBottom: 32 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'center' }}>
              {tools.map((t) => (
                <span key={t} className="tag-chip" style={{ borderColor: 'color-mix(in srgb, var(--accent-marketing) 50%, transparent)' }}>{t}</span>
              ))}
            </div>
          </div>

          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 16, textAlign: 'center' }}>Marketing Projects</p>
          <div
            role="button"
            tabIndex={0}
            onClick={openContactForm}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openContactForm()}
            className="glass reveal add-project-cta"
            style={{
              padding: 28,
              borderRadius: 16,
              border: '2px solid color-mix(in srgb, var(--accent-marketing) 50%, transparent)',
              backgroundColor: 'color-mix(in srgb, var(--accent-marketing) 12%, transparent)',
              textAlign: 'center',
              cursor: 'pointer',
              maxWidth: 260,
              margin: '0 auto',
              boxShadow: '0 8px 32px var(--glass-shadow-dark), 0 0 0 1px color-mix(in srgb, var(--accent-marketing) 15%, transparent)',
            }}
          >
            <span style={{ fontSize: 28, color: 'var(--accent-marketing)', fontWeight: 700 }}>+</span>
            <p style={{ fontSize: 15, color: 'var(--text-primary)', marginTop: 8, fontWeight: 600 }}>Add Marketing Project</p>
            <p style={{ fontSize: 13, color: 'var(--accent-marketing)', marginTop: 4 }}>Got a project? Let's connect →</p>
          </div>
        </div>
        <SectionCertifications area="marketing" accent="var(--accent-marketing)" />
      </section>
    </>
  );
}
