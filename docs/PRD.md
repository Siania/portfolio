# PRD: oksanakozhan.vercel.app — Portfolio Website

**Owner:** Oksana Kozhan · **Status:** Live (v2 deployed 2026-11-23) · **Last updated:** 2026-11-23

---

## 1. Problem

Recruiters spend seconds on a candidate's site. The previous version presented five identities at once
(partnerships, affiliates, AI, legal, events), so it read as unfocused, and its content rendered only in
the browser, so search engines and link previews saw an empty page. The site has to make one clear
case, fast: *a performance & partner marketer with proven results*, and it has to be findable.

## 2. Goals

| # | Goal | Measured by |
|---|---|---|
| G1 | A recruiter understands who Oksana is and what she has achieved within 10 seconds | Hero shows title, one-line value statement and 3–4 verified numbers above the fold |
| G2 | Every claim can be verified | Each metric names its source; each partner or event links to a public page |
| G3 | Recruiters and search engines can read the full content without JavaScript | All routes pre-rendered to static HTML; sitemap lists every route |
| G4 | It is one click from interest to contact or CV | CV download and contact visible in hero and contact section |
| G5 | The site supports the job search without looking like a job search | No "open to work" language; tone of an established professional |

### Non-goals
- A blog or regularly updated content
- A CMS or admin panel (content lives in code)
- Multilingual versions of the site (English only for now)
- Tracking individual visitors beyond Vercel Analytics' anonymous page metrics

## 3. Users

| User | What they need | Where they come from |
|---|---|---|
| **Recruiter / talent partner** (primary) | Role fit in seconds, proof of results, CV, contact | LinkedIn profile, CV link, application forms |
| **Hiring manager** | Depth: what she actually did, how, with what results | Link in a cover letter or application |
| **Network contact** (partners, event organisers, MPs she worked with) | Credible summary of her work and its impact | LinkedIn, email signature |
| **Search engines / link previews** | Readable HTML, correct metadata, sitemap | Google, LinkedIn and Slack link unfurls |

## 4. Positioning (content rules)

- **Headline:** Oksana Kozhan — Performance & Partner Marketer
- **Value line:** Marketing, partner growth and campaigns across languages, backed by a law degree in privacy & compliance.
- **Supporting skills, not identities:** AI automation, legal/GDPR, events.
- **Location:** Based in Rennes, France · EU work-ready (Finland/France).
- **Tone:** confident, specific, numbers first; no "open to work" or "looking for" phrasing.
- **ATAS work** is described as *strategy for incoming partners*, never as sourcing or recruiting partners.
- **Every bullet:** action verb + what + measurable result. No duty-only bullets.
- **Only verified facts.** Unconfirmed numbers stay hidden in data (rendered only when filled in).

## 5. Information architecture (home page order)

1. **Hero** — name, title, value line, location, tags, CTAs (*Explore my work*, *Download CV*), 4 stats
2. **About** — two short paragraphs + location and languages
3. **Marketing** — lead entry: Marketing Coordinator, Ukrainian Association in Finland (metrics grid, results bullets, verified events, partners, proof links, linked case studies); poster design; tools
4. **Partner & Affiliate Growth** — ATAS role, partner lifecycle, commercial models, compliance edge
5. **Selected Projects & Volunteering** — VPEB Music, Young Fashion Show, Slush, Kamiina Keräys, Helsinki Book Fair, Association of Lawyers of Ukraine
6. **Certifications**
7. **AI & Process Optimization**
8. **Legal**
9. **Education** (deliberately low) + academic projects
10. **Contact** — form, email, phone, LinkedIn, CV

Detail pages: `/projects/:slug` (case studies), `/education/:slug` (institution and course pages).
Redirect: `/projects/fundraising` → `/#marketing` (merged entry).

## 6. Functional requirements

| ID | Requirement | Priority | Status |
|---|---|---|---|
| F1 | Hero with title, value line, location, CTAs and verified stats | Must | Done |
| F2 | Marketing Coordinator entry with metrics grid, events, partners, proof links | Must | Done |
| F3 | Hidden-until-filled placeholders for unconfirmed metrics (UYS: followers, attendance, creators; ATAS: partners, registrations, growth) | Must | Done (values pending) |
| F4 | Downloadable CV (PDF) matching the positioning, in hero and contact | Must | Done |
| F5 | Section navigation with active-section highlight | Must | Done |
| F6 | Case-study pages for projects; education pages with course details | Should | Done |
| F7 | Contact form (mailto) + direct contact links | Must | Done |
| F8 | Light / dark / dim theme switcher, persisted per visitor | Could | Done |
| F9 | Single source for repeated facts (`src/data/profile.js`: title, location, languages, contact, CV path) | Must | Done |
| F10 | Language count derived from the language list, not hard-coded | Should | Done |

## 7. Technical requirements

| ID | Requirement | Status |
|---|---|---|
| T1 | React 19 + Vite, React Router, deployed on Vercel from `main` | Done |
| T2 | Build-time pre-rendering of every route (`src/entry-server.jsx`, `scripts/prerender.mjs`); client hydrates | Done (98 routes) |
| T3 | Sitemap generated at build from the route list; `robots.txt` points to it; canonical URL kept | Done |
| T4 | Title, meta description, keywords, Open Graph, Twitter card and JSON-LD (Person + WebSite) match the positioning | Done |
| T5 | No hydration errors; browser-only APIs guarded during pre-render | Done |
| T6 | Background video skipped on small screens and for reduced-motion users | Done |
| T7 | Lint passes (`npm run lint`) before deploy | Done |

## 8. Success metrics

- **Search appearances** for "Oksana Kozhan" and "performance marketer Rennes" (Google Search Console) — baseline after sitemap submission
- **CV downloads** and **contact clicks** per week (Vercel Analytics custom events `cv_download`, `contact_click`, `contact_form_submit`)
- **Recruiter replies** that reference the portfolio (tracked manually in `job_search_tracker.csv`)
- **LinkedIn → site** referral visits (Vercel Analytics referrers)

## 9. Content sources of truth

| Content | Source |
|---|---|
| Social media metrics | Meta Business Suite export, 20 May 2024 – 22 Mar 2025 vs previous year (2025 portfolio PDF) |
| Events, partners, credits | `ai-job-search/documents/uys_events_research_2024-2025.md` (ukrainians.fi, approved) |
| Kamiina Keräys result | ukrainians.fi report: €43,367, 260 stoves |
| Education dates | Law 2018–2023; Turku exchange 2022 (transcript) |
| CV | `ai-job-search/cv/main_marketer.tex` → `public/Oksana_Kozhan_CV.pdf` |

## 10. Open items / backlog

| # | Item | Owner |
|---|---|---|
| B1 | Fill pending metrics (UYS follower growth, attendance, creator network; ATAS partners, registrations, growth) | Oksana |
| B2 | Confirm language list (site shows 6; brief mentioned 8) | Oksana |
| B3 | Replace "Open to marketing roles…" in hero and contact with neutral copy (G5) | Done 2026-11-23 (also removed from meta, JSON-LD and CV) |
| B4 | Add Vercel Analytics custom events for CV download and contact clicks | Done 2026-11-23: `cv_download` (from hero/contact), `contact_click` (email/phone/linkedin), `contact_form_submit` |
| B5 | Submit sitemap in Google Search Console | Oksana |
| B6 | Dedicated case-study page for the Marketing Coordinator role (currently inline) | Later |
| B7 | Helsingin Sanomat partnership: keep off the site unless a public source is found | Oksana |
| B8 | Accessibility pass (contrast in dim theme, focus states, alt text on posters) | Partly done: global keyboard focus ring; alt text present on all content images. Dim-theme contrast check still to do |
