import { certsFor } from '../data/certifications';

// Certificates for one area, rendered at the bottom of that area's section.
export default function SectionCertifications({ area, accent = 'var(--accent-neutral)' }) {
  const certs = certsFor(area);
  if (!certs.length) return null;

  return (
    <div style={{ maxWidth: 900, margin: '32px auto 0' }}>
      <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 20, fontWeight: 600, letterSpacing: '0.05em', marginBottom: 16 }}>
        Certifications
      </h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
        {certs.map((cert) => {
          const body = (
            <>
              <h4 style={{ fontFamily: 'var(--font-accent)', fontSize: 15, fontWeight: 600, letterSpacing: '0.03em', marginBottom: 6 }}>{cert.name}</h4>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', marginBottom: cert.note ? 6 : 10 }}>{cert.institution}</p>
              {cert.note && <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: 10 }}>{cert.note}</p>}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                {cert.year ? <span className="tag-chip" style={{ borderColor: `color-mix(in srgb, ${accent} 50%, transparent)` }}>{cert.year}</span> : <span />}
                {cert.link && <span style={{ fontSize: 13, color: accent }}>View →</span>}
              </div>
            </>
          );
          const style = { padding: 20, borderRadius: 16, display: 'block', textDecoration: 'none', color: 'inherit' };
          return cert.link ? (
            <a key={cert.name} href={cert.link} target="_blank" rel="noopener noreferrer" className="glass-deep reveal" style={style}>
              {body}
            </a>
          ) : (
            <div key={cert.name} className="glass-deep reveal" style={style}>{body}</div>
          );
        })}
      </div>
    </div>
  );
}
