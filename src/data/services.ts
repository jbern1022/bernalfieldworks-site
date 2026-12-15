export interface Service {
  name: string;
  problem: string;
  scope: string;
  deliverables: string[];
  exclusions: string[];
}

export const services: Service[] = [
  {
    name: 'Program delivery diagnostic',
    problem: 'A cross-team technology program is late, unclear or hard to steer, and leadership needs an honest picture before deciding what to change.',
    scope: 'A bounded, fixed-scope assessment of one program: plans, dependencies, risks, governance and delivery data.',
    deliverables: ['Delivery map of workstreams and dependencies', 'Risk and issue register with owners', 'Prioritized action plan with measurable acceptance criteria'],
    exclusions: ['Ongoing program management (contracted separately, if at all)', 'Staffing or vendor selection decisions'],
  },
  {
    name: 'Business systems and workflow assessment',
    problem: 'Work moves between systems by hand, data disagrees across tools, or a process breaks whenever one person is out.',
    scope: 'A bounded assessment of one workflow and the systems it touches.',
    deliverables: ['Current-state process map', 'Integration and data inventory', 'Requirements and automation options with trade-offs', 'Implementation proposal'],
    exclusions: ['Building the integration (contracted separately, if at all)', 'Access to production systems or personal data beyond what the assessment needs'],
  },
  {
    name: 'Stalled program recovery',
    problem: 'An important initiative has stalled for months or years, ownership is unclear, and each restart attempt loses momentum.',
    scope: 'A fixed-scope recovery engagement for one program: find the real blockers, reset the plan and get it moving again.',
    deliverables: ['Diagnosis of technical, organizational and vendor blockers', 'Reset plan with scope, owners, milestones and decision points', 'Delivery guardrails such as release, testing and security checks', 'Hand-off plan so the team can sustain momentum'],
    exclusions: ['Open-ended interim program management (contracted separately, if at all)', 'Guaranteed outcomes for decisions outside the engagement'],
  },
];
