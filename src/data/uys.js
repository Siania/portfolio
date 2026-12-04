// Marketing Coordinator role at Ukrainalaisten yhdistys Suomessa ry.
// Metrics: Meta Business Suite exports, 20 May 2024 – 22 Mar 2025 vs the previous year
// (from Oksana's 2025 portfolio PDF). Events and partners: verified on ukrainians.fi,
// see ai-job-search/documents/uys_events_research_2024-2025.md.

export const uysRole = {
  title: 'Marketing Coordinator',
  org: 'Ukrainalaisten yhdistys Suomessa ry',
  orgEn: 'Ukrainian Association in Finland',
  location: 'Helsinki',
  period: 'May 2024 – May 2025',
};

export const uysMetrics = [
  { value: '1.9M', label: 'Facebook views' },
  { value: '493K', label: 'Facebook reach, +57% YoY' },
  { value: '76K', label: 'Facebook interactions, +70% YoY' },
  { value: '93K', label: 'Instagram reach, +423% YoY' },
  { value: '12.4K', label: 'Link clicks (FB + IG)' },
  { value: '€100K+', label: 'Raised in one campaign I ran (MTV3 media partner)' },
];

// Still to be filled by Oksana from Meta/Instagram insights; rendered only when set.
export const uysPendingMetrics = {
  followerGrowth: null, // e.g. '2,100 → 3,700'
  eventAttendance: null,
  creatorsInNetwork: null,
};

export const uysBullets = [
  'Managed marketing, social media and design for the association’s events and campaigns (May 2024 – May 2025); Facebook reach up 57% and Instagram reach up 423% year on year (measured 20 May 2024 – 22 Mar 2025)',
  'Planned and ran targeted Meta ad campaigns and an optimised posting schedule; over the same period the pages logged 1.9M Facebook views and 12.4K link clicks',
  'Created and ran influencer and UGC collaborations, building a network of micro-influencers, creators and artists in the Finnish market',
  'Designed posters, campaign visuals and event materials across the II Ukraine Season festival, including Ukrainian Film Days at Cinema Orion and the Shchedryk concert at Helsinki Cathedral',
  'Created and ran a fundraising campaign that raised over €100,000, with MTV3 as media partner showing it, plus ads and newspaper',
  'Planned and ran the Kamiina Keräys stove campaign, including its visual design, which raised €43,367 and funded 260 stoves',
  'Co-organised the Nordic Ukraine Advocacy Summit (June 2024) with the Nordic Ukraine Forum, including a lecture by a Member of Parliament at the Finnish Parliament',
  'Kept the WordPress website up to date for every event and campaign',
];

// Verified on ukrainians.fi (research table, Nov 2026). Pending Oksana's approval before deploy.
export const uysEvents = [
  { name: 'Nordic Ukraine Advocacy Summit 2024', date: '14–15 Jun 2024', venue: 'Helsinki, incl. a lecture at the Finnish Parliament' },
  { name: 'Helsinki Pride 2024: first participation as community partner', date: '26–29 Jun 2024', venue: 'Helsinki' },
  { name: 'Ukrainian Independence Day: “United for Ukraine”', date: '24 Aug 2024', venue: 'Senate Square, Helsinki' },
  { name: 'Unity Cup 2024 charity football tournament', date: '31 Aug 2024', venue: 'POHU Arena, Helsinki' },
  { name: 'II Ukraine Season 2024 festival (credited: SMM & design)', date: '19 Sep – 30 Nov 2024', venue: 'Helsinki, multiple venues' },
  { name: 'Kamiina Keräys stove campaign: €43,367 raised, 260 stoves', date: 'Oct 2024 – Jan 2025', venue: 'Online' },
  { name: 'Ukrainian programme & stand at the Helsinki Book Fair', date: '24–27 Oct 2024', venue: 'Helsinki Book Fair' },
  { name: 'VIII Ukrainian Film Days', date: '7–10 Nov 2024', venue: 'Cinema Orion, Helsinki' },
  { name: 'Shchedryk youth choir concert', date: '20 Nov 2024', venue: 'Helsinki Cathedral' },
  { name: 'Valoa Ukrainaan: 3rd anniversary of the full-scale invasion', date: '24 Feb 2025', venue: 'Senate Square, Helsinki' },
  { name: 'Soldiers of Song screening', date: '27 Apr 2025', venue: 'Cinema Orion, Helsinki' },
];

export const uysPartners = [
  'City of Helsinki',
  'Ministry of Education and Culture',
  'Prime Minister’s Office',
  'University of Helsinki',
  'Embassy of Ukraine in Finland',
  'Finnish Parliament',
  'Konrad-Adenauer-Stiftung',
  'Alfred Kordelin Foundation',
  'Helsinki Book Fair',
  'Ukrainian Institute',
  'Helsinki Pride',
];

export const uysProof = [
  { label: 'Ukraine Season 2024: credited for SMM & design', url: 'https://ukrainians.fi/en/ukraine-season-2024/' },
  { label: 'Nordic Ukraine Advocacy Summit 2024', url: 'https://ukrainians.fi/en/nuas2024-en/' },
  { label: 'Valoa Ukrainaan 2025: photo credit', url: 'https://ukrainians.fi/fi/valoa-ukrainaan/' },
];
