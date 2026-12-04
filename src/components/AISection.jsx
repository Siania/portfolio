import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import GlassDivider from './GlassDivider';
import SectionCertifications from './CertificationsSection';
import { profile } from '../data/profile';

const systems = [
  { title: 'Partnership management hub', desc: 'The tool I run my affiliate partner book from daily: daily data refresh, KPI dashboard, partner prioritisation and a built-in Claude assistant. I built it to decide which partners get my time first; my book has the highest growth of 4 managers in Q4 to date.', note: 'Private (company data) · demo on request' },
  { title: 'Exam prep platform', desc: 'Seven exam preps with spaced-repetition cards, timed answers marked against key points, mock exams and a reward layer of mini-games where chips are earned only by studying.', link: 'https://ng302-negotiation-exam-prep.vercel.app' },
  { title: 'Concrete takeoff & bidding tool', desc: 'Reads architectural PDFs with OCR and line detection and turns the measurements into a priced quote for concrete foundations.', note: 'Sold to a client · no longer public' },
  { title: 'Hammer Time Oy website', desc: 'Client website for a concrete construction company in Finland: Finnish and English, project gallery, quote request and feedback forms.', link: 'https://www.hammertime.fi' },
  { title: 'Linklingo', desc: 'Rewrites a LinkedIn About section in the user’s own voice from their uploaded documents, switching between OpenAI, Gemini and xAI models.', link: 'https://linklingo.vercel.app' },
  { title: 'TokTravel', desc: 'Saves travel places from TikTok, Reels and Shorts into one trip list. Landing page with sign-up flow; app in development.', link: 'https://toktravel.app' },
];

const principles = ['Automate the real bottleneck', 'Human review before anything ships', 'Data kept inside sanctioned tools'];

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
          <h2 className="section-title">AI & Systems I&rsquo;ve Built</h2>
          <p className="section-subtitle">Dashboards, automation and products, shipped</p>
        </div>

        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div className="glass-deep section-ai reveal" style={{ padding: 28, borderRadius: 16, marginBottom: 32 }}>
            <p style={{ fontSize: 16, color: 'var(--text-secondary)', lineHeight: 1.8, margin: 0 }}>
              I build the tools I run my work from, mostly with Claude Code: dashboards, automations and full products.
              Reporting and manual checks go to the system, so my time goes to partner strategy and negotiation.
            </p>
          </div>

          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
            Systems I&rsquo;ve built
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, marginBottom: 32 }}>
            {systems.map((sys) => {
              const body = (
                <>
                  <h4 style={{ fontFamily: 'var(--font-accent)', fontSize: 15, fontWeight: 600, letterSpacing: '0.04em', marginBottom: 8 }}>{sys.title}</h4>
                  <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.65, margin: 0 }}>{sys.desc}</p>
                  <p style={{ fontSize: 13, color: accent, marginTop: 10, marginBottom: 0 }}>{sys.link ? 'View live →' : sys.note}</p>
                </>
              );
              const style = { padding: 22, borderRadius: 16, display: 'block', textDecoration: 'none', color: 'inherit' };
              return sys.link ? (
                <a key={sys.title} href={sys.link} target="_blank" rel="noopener noreferrer" className="glass-deep section-ai reveal" style={style}>{body}</a>
              ) : (
                <div key={sys.title} className="glass-deep section-ai reveal" style={style}>{body}</div>
              );
            })}
          </div>
          <div className="reveal" style={{ textAlign: 'center', marginTop: -16, marginBottom: 32 }}>
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="glass pill" style={{ display: 'inline-block', padding: '10px 20px', fontSize: 14, color: 'inherit', textDecoration: 'none' }}>
              More on GitHub →
            </a>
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
