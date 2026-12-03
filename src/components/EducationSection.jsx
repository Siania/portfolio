import { Link } from 'react-router-dom';
import { useRevealOnScroll } from '../hooks/useIntersectionObserver';
import GlassDivider from './GlassDivider';

const education = [
  { name: 'Rennes School of Business', degree: 'Double-Degree Bachelor, Digital Marketing specialisation (with Metropolia)', period: 'Sep 2026 – Apr 2027', slug: 'rennes' },
  { name: 'Metropolia University of Applied Sciences', degree: 'Degree Programme in European Business Administration (in progress)', period: '2024 – present', slug: 'metropolia' },
  { name: 'Aalto University Open University', degree: 'Open university studies: business and law courses', period: '2024 – present', slug: 'aalto' },
  { name: 'Ivan Franko National University of Lviv', degree: "Bachelor's Degree in Law (diploma, June 2023)", period: '2018 – 2023', slug: 'ivan-franko' },
  { name: 'University of Turku', degree: 'Exchange semester, Faculty of Law', period: 'Autumn 2022', slug: 'university-of-turku' },
];

const academic = [
  { title: 'Market Entry Strategy: Rhode Skin into Finland', desc: 'Marketing plan for a US beauty brand entering Finland: competitor analysis, target segments, digital tactics.' },
  { title: 'Sustainability Strategy: Nova Post', desc: 'ESG framework aligned with EU sustainability standards.' },
  { title: 'Applied Project: Visiontech Solutions', desc: 'Business process improvements for multinational operations.' },
];

export default function EducationSection() {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <>
      <GlassDivider />
      <section id="education" ref={ref} className={isVisible ? 'visible' : ''}>
        <div className="reveal reveal-header">
          <h2 className="section-title">Education</h2>
          <p className="section-subtitle">Law · Business · Digital Marketing</p>
        </div>
        <div style={{ maxWidth: 760, margin: '0 auto' }}>
          {education.map((edu) => (
            <Link
              key={edu.slug}
              to={`/education/${edu.slug}`}
              className="glass reveal"
              style={{ display: 'flex', justifyContent: 'space-between', gap: 16, padding: '16px 24px', borderRadius: 12, marginBottom: 10, textDecoration: 'none', color: 'inherit' }}
            >
              <span>
                <strong style={{ display: 'block' }}>{edu.name}</strong>
                <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{edu.degree}</span>
              </span>
              <span style={{ fontSize: 13, color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{edu.period}</span>
            </Link>
          ))}
          <h3 style={{ fontFamily: 'var(--font-accent)', fontSize: 16, fontWeight: 600, letterSpacing: '0.05em', margin: '28px 0 12px' }}>
            Academic projects
          </h3>
          {academic.map((item) => (
            <div key={item.title} className="glass reveal" style={{ padding: '14px 24px', borderRadius: 12, marginBottom: 10 }}>
              <strong style={{ display: 'block', fontSize: 15 }}>{item.title}</strong>
              <span style={{ fontSize: 14, color: 'var(--text-secondary)' }}>{item.desc}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
