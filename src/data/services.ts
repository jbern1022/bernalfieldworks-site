export interface Service {
  name: string;
  problem: string;
  help: string;
  outcomes: string[];
  startWith: string;
  lead: boolean;
}

// Owner-approved six-line catalog (2026-12-19). `lead` marks the three lines the page opens with.
export const services: Service[] = [
  {
    name: 'IT Services & Operations',
    problem: 'Technology problems keep interrupting the work, and nobody clearly owns them.',
    help: 'Scheduled support, setting up new staff and devices, cloud and email administration, maintenance, and checks that backups work.',
    outcomes: ['A clear list of what you have and who looks after it', 'Regular maintenance with a plain-language summary', 'Documentation you keep'],
    startWith: 'An inventory and support review',
    lead: true,
  },
  {
    name: 'Project & Program Delivery',
    problem: 'You have an important project and no one with the time to run it.',
    help: 'Planning, vendor and stakeholder coordination, status reporting, testing and go-live.',
    outcomes: ['One plan everyone works from', 'Honest status, risks and decisions in writing', 'A handover to the person who will own the result'],
    startWith: 'A short planning engagement',
    lead: true,
  },
  {
    name: 'Initiative Recovery',
    problem: 'A project is late, over budget or stuck, and each restart loses momentum.',
    help: 'An independent look at what is really blocking the work, then a reset plan. Recovery work is agreed separately.',
    outcomes: ['The causes, not only the symptoms', 'Options to continue, change scope, pause or stop', 'A short recovery plan with owners and dates'],
    startWith: 'A fixed-scope project review',
    lead: true,
  },
  {
    name: 'Business Systems & Integration',
    problem: 'People retype the same data in several tools, and the numbers never match.',
    help: 'Mapping how work moves today, connecting systems, moving data, and automating the repetitive steps.',
    outcomes: ['A picture of the current and improved process', 'Fewer manual steps, tested with your data', 'A guide and training for your team'],
    startWith: 'A review of one workflow',
    lead: false,
  },
  {
    name: 'Software & Solution Development',
    problem: 'Nothing off the shelf fits, or an old tool is holding you back.',
    help: 'Checking existing tools first, then building small business apps, internal tools, dashboards or data pipelines when they are needed.',
    outcomes: ['Requirements agreed before building', 'A tested release and clear ownership of the code', 'Deployment and maintenance notes'],
    startWith: 'A feasibility and requirements review',
    lead: false,
  },
  {
    name: 'Technology Strategy & Advisory',
    problem: 'You face an expensive technology decision and need advice from someone who is not selling the product.',
    help: 'Roadmaps, vendor and investment options, cloud cost reviews, and part-time technology leadership.',
    outcomes: ['Options compared in plain language', 'A prioritized roadmap', 'Reasons written down so you can revisit them'],
    startWith: 'A focused review of one decision',
    lead: false,
  },
];

export const engagementModels = [
  { name: 'Assess', text: 'A fixed-scope review. You get findings, risks and prioritized recommendations.' },
  { name: 'Plan', text: 'Requirements, a roadmap, milestones and what "done" means.' },
  { name: 'Deliver', text: 'Hands-on work with agreed deliverables, testing and handover.' },
  { name: 'Support', text: 'Scheduled help or part-time leadership, with hours, coverage and exclusions in writing.' },
];
