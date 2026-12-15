// Project catalog. Every claim here must be true on `verified` date.
// Stage vocabulary is fixed so the filter and badges stay honest.
export type Stage = 'In development' | 'Experimental' | 'Closed beta' | 'Research' | 'Discovery';
export const stages: Stage[] = ['In development', 'Experimental', 'Closed beta', 'Research', 'Discovery'];

export interface Project {
  slug: string;
  name: string;
  stage: Stage;
  lane: 'Public interest' | 'Applied research' | 'Consumer';
  purpose: string;           // one sentence, card text
  verified: string;          // YYYY-MM-DD the facts below were last checked
  beneficiaries: string;
  method: string[];
  limitations: string[];
  evidence: { label: string; href?: string; note: string }[];
  link?: { href: string; label: string };   // only public, safe links, checked on `verified`
  image?: { src: string; alt: string };      // screenshot dated the same day as `verified`
  art?: 'pajarito';                          // original illustration instead of a screenshot (no real data)
  tags: string[];
  featured?: boolean;
  needsReview?: boolean;     // true = name/stage not yet confirmed by Joe; hidden in production
}

export const projects: Project[] = [
  {
    slug: 'sunshine-ledger',
    name: 'Sunshine Ledger',
    stage: 'In development',
    lane: 'Public interest',
    featured: true,
    purpose: 'Reduces barriers to democratic participation through clear, verified civic knowledge.',
    tags: ['Florida', 'Source-linked', 'Quote-checked', 'Nonpartisan'],
    image: { src: '/images/projects/sunshine-ledger-2026-12-14.webp', alt: 'Sunshine Ledger page for Florida Senate bill S0098, showing the bill\'s own words quoted by section, a note that quotes were checked word for word against the bill text, and a link to the source document.' },
    link: { href: 'https://sunshineledger.josephbernal.com/', label: 'Open Sunshine Ledger' },
    verified: '2026-12-14',
    beneficiaries: 'Florida residents, local journalists, nonprofits and researchers who need to understand legislation and local government without reading every bill.',
    method: [
      'Plain-language summaries sit next to the official text and primary sources they summarize.',
      'Quotes are checked against the source text; a quote that cannot be found in the source is not shown.',
      'Readers can flag errors. Corrections and their history stay visible.',
      'No partisan labels and no composite scores of officials.',
    ],
    limitations: [
      'Coverage is limited to the Florida and local bodies listed in the product, and only to the verified extent shown there.',
      'Some local sources are not yet updated on schedule; the product lists which ones on its home page.',
      'Labeled as an MVP. Some summaries are AI-assisted and say so, with the model and method shown.',
      'Outcome assessments are shown only where evidence supports them; otherwise they are marked not yet evaluable.',
      'A resident and journalist pilot is planned for early 2027. Results will be published here, including what did not work.',
    ],
    evidence: [
      { label: 'Methodology and data sources', href: 'https://sunshineledger.josephbernal.com/methodology', note: 'how summaries, quotes and sources are produced and checked.' },
      { label: 'Flag an error', note: 'every summary block has a "Flag this block" link in the product.' },
    ],
  },
  {
    slug: 'futbol-modelo',
    name: 'Futbol Modelo',
    stage: 'Experimental',
    lane: 'Applied research',
    featured: true,
    purpose: 'Investigates sports forecasting through testable models and calibration, with every prediction locked before kickoff.',
    tags: ['Soccer', 'NBA', 'NFL', 'Calibration'],
    image: { src: '/images/projects/futbol-modelo-2026-12-14.webp', alt: 'Futbol Modelo track record page showing 16,103 graded predictions and a calibration table by sport: soccer 5.9 points mean gap, NBA 11.6, NFL 12.1.' },
    link: { href: 'https://futbol.josephbernal.com/', label: 'Open Futbol Modelo' },
    verified: '2026-12-14',
    beneficiaries: 'People interested in sports analytics and in how well probabilistic forecasts actually hold up.',
    method: [
      'Forecasts are timestamped and preserved before matches are played.',
      'Accuracy is measured with calibration, not only hit rate, and the misses stay on the record.',
      'Model changes are documented with the date they took effect.',
    ],
    limitations: [
      'Experimental research, not betting advice. No results are guaranteed.',
      'Soccer (MLS, Premier League, Serie A, La Liga, Bundesliga) is the most mature. NBA and NFL forecasts are newer and less well calibrated, and the track record shows it.',
      'This site makes no performance claims of its own. The public track record is the source of truth.',
    ],
    evidence: [
      { label: 'Track record', href: 'https://futbol.josephbernal.com/track-record', note: 'every graded prediction, filterable, with a biggest-misses view and CSV download.' },
      { label: 'Model changelog', href: 'https://futbol.josephbernal.com/model-changelog', note: 'dated model changes.' },
      { label: 'Lessons learned', href: 'https://futbol.josephbernal.com/lessons-learned', note: 'what did not work.' },
    ],
  },
  {
    slug: 'pajarito',
    name: 'Pajarito',
    stage: 'Closed beta',
    lane: 'Consumer',
    featured: true,
    purpose: 'Explores private family gift coordination that keeps surprises surprising.',
    art: 'pajarito',
    tags: ['Privacy', 'Family', 'Invite only'],
    verified: '2026-12-14',
    beneficiaries: 'Families and small groups coordinating gifts without spoiling the surprise.',
    method: [
      'Privacy and surprise safeguards are designed in from the start.',
      'Tested in a small closed family beta before any wider release.',
    ],
    limitations: [
      'Not open for sign-ups. There is no public beta.',
      'Beta participants and their data are never shown here.',
    ],
    evidence: [],
  },
  {
    slug: 'access-ledger',
    name: 'Access Ledger',
    stage: 'Research',
    lane: 'Public interest',
    purpose: 'Research into anonymous-first, verified guidance for navigating complex life processes.',
    tags: ['Anonymous-first', 'Verified sources'],
    verified: '2026-12-14',
    beneficiaries: 'People facing complex administrative processes who need reliable, verified information and qualified referrals.',
    method: [
      'Anonymous-first design: useful without creating an account or sharing personal details.',
      'Points to verified official sources and qualified help.',
    ],
    limitations: [
      'Research stage. No product is available.',
      'Will not provide individualized legal advice.',
    ],
    evidence: [],
  },
  {
    slug: 'tenant-ledger',
    name: 'Tenant Ledger',
    stage: 'Discovery',
    lane: 'Public interest',
    purpose: 'Discovery work on making housing records and tenant rights information easier to find and verify.',
    tags: ['Housing', 'Public records'],
    verified: '2026-12-14',
    beneficiaries: 'Renters, housing advocates and researchers.',
    method: ['Problem discovery and source inventory before any build.'],
    limitations: ['Discovery stage. No production system exists.'],
    evidence: [],
    needsReview: true,
  },
  {
    slug: 'evidence-engine',
    name: 'Evidence Engine',
    stage: 'Discovery',
    lane: 'Applied research',
    purpose: 'A platform thesis: shared tooling for source-linked, correctable evidence across projects.',
    tags: ['Platform', 'Evidence'],
    verified: '2026-12-14',
    beneficiaries: 'Bernal Field Works projects first; possibly other public-interest teams later.',
    method: ['Generalizes patterns proven in Sunshine Ledger only after they work there.'],
    limitations: ['Discovery stage. No production system exists.'],
    evidence: [],
  },
];

// Production builds drop anything not yet confirmed. Preview shows it with a marker.
import { site } from './site';
export const visibleProjects = projects.filter((p) => site.preview || !p.needsReview);
