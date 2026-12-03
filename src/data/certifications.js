// Certificates, each shown inside the section it supports.
// Degrees and university studies live in Education (src/data/education.js), not here.
export const certifications = [
  // Business development & partnerships
  { area: 'partnerships', name: 'Forward', institution: 'McKinsey.org', year: 'Jun 2026', link: '/certificates/mckinsey-forward.pdf' },
  { area: 'partnerships', name: 'Inside LVMH Certificate', institution: 'LVMH', year: 'Jul 2026', link: '/certificates/inside-lvmh.pdf' },
  { area: 'partnerships', name: 'Project Management', institution: 'Foundation 4 Project Management Professionals Finland', year: '2026', link: '/certificates/project-management.pdf' },
  { area: 'partnerships', name: 'What is design thinking?', institution: 'IBM SkillsBuild', year: '2026', link: 'https://skills.yourlearning.ibm.com/certificate/share/e0c94b9605ewogICJvYmplY3RUeXBlIiA6ICJBQ1RJVklUWSIsCiAgImxlYXJuZXJDTlVNIiA6ICI4ODIxMjg3UkVHIiwKICAib2JqZWN0SWQiIDogIkFMTS1DT1VSU0VfNDA2NzU1NiIKfQbe95d154cb-10' },

  // Marketing
  { area: 'marketing', name: 'Foundations of Digital Marketing and E-commerce', institution: 'Google (Coursera)', year: '2026', link: 'https://coursera.org/share/98f260f4579c3bb183314a0536ec4f03' },
  { area: 'marketing', name: 'SMM Certification', institution: 'Certificate', year: '', link: '/certificates/oksana-kozhan-certificate.pdf' },

  // AI
  { area: 'ai', name: 'Claude Code in Action', institution: 'Anthropic Education', year: 'Jun 2026', link: 'https://verify.skilljar.com/c/u9tvqzam8coc' },
  { area: 'ai', name: 'AI and Digital Transformation in Government', institution: 'Saïd Business School, University of Oxford', year: '2026', link: 'https://certify.sbs.ox.ac.uk/1455bbec-b60d-4933-97ca-aa49db77a990' },

  // Legal
  { area: 'legal', name: 'AI, Justice, and the Rule of Law', institution: 'Saïd Business School, University of Oxford', year: 'May 2026', link: '/certificates/ai-justice-rule-of-law.pdf' },
];

export const certsFor = (area) => certifications.filter((c) => c.area === area);
