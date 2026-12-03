import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import GlassDivider from './GlassDivider';
import ContactForm from './ContactForm';
import { track } from '@vercel/analytics';
import { profile } from '../data/profile';

export default function ContactSection({ asPage = false }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <>
      {!asPage && <GlassDivider />}
      <section id="contact" ref={ref} className={isVisible ? 'visible' : ''}>
        <div className="reveal reveal-header">
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">Partnerships and business development. Let’s talk.</p>
          <p style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 4 }}>{profile.location}</p>
        </div>

        <div
          className="glass-deep reveal"
          style={{
            maxWidth: 560,
            margin: '0 auto',
            padding: 40,
            borderRadius: 20,
          }}
        >
          <ContactForm />
        </div>

        <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', marginTop: 32 }}>
          <a href="mailto:oksana.kozhan.fi@gmail.com" onClick={() => track('contact_click', { type: 'email' })} className="glass pill tag-chip" style={{ padding: '12px 20px', textDecoration: 'none', color: 'inherit' }}>
            oksana.kozhan.fi@gmail.com
          </a>
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`} onClick={() => track('contact_click', { type: 'phone' })} className="glass pill tag-chip" style={{ padding: '12px 20px', textDecoration: 'none', color: 'inherit' }}>
            {profile.phone}
          </a>
          <a href="https://www.linkedin.com/in/oksana-kozhan/" target="_blank" rel="noopener noreferrer" onClick={() => track('contact_click', { type: 'linkedin' })} className="glass pill tag-chip" style={{ padding: '12px 20px', textDecoration: 'none', color: 'inherit' }}>
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" onClick={() => track('contact_click', { type: 'github' })} className="glass pill tag-chip" style={{ padding: '12px 20px', textDecoration: 'none', color: 'inherit' }}>
            GitHub
          </a>
          <a href={profile.cv} download onClick={() => track('cv_download', { from: 'contact' })} className="glass pill tag-chip" style={{ padding: '12px 20px', textDecoration: 'none', color: 'inherit' }}>
            Download CV (PDF)
          </a>
        </div>
      </section>
    </>
  );
}
