export interface Role {
  id: string;
  title: string;
  company: string;
  /** Short label used on the route profile. */
  short: string;
  place: string;
  start: number;
  /** Last year in the role, or null while ongoing. */
  end: number | null;
  desc: string;
  responsibilities: string[];
  stack: string[];
  /** Own studio running alongside employment; drawn as a parallel track and left out of the stack count. */
  parallel?: boolean;
}

export interface RoleWithAdded extends Role {
  /** Technologies this role added to the cumulative stack. */
  added: string[];
  /** Cumulative count of distinct technologies after this role started. */
  total: number;
}

const source: Role[] = [
  {
    id: 'fenom',
    title: 'CEO, Software Engineer',
    company: 'Fenom Ltd.',
    short: 'Fenom',
    place: 'Zagreb, Croatia',
    start: 2017,
    end: null,
    parallel: true,
    desc: 'Using my experience and knowledge to help small businesses and individuals create their online presence. I work closely with clients to understand their needs and goals, and help develop custom solutions that meet those requirements.',
    responsibilities: [],
    stack: [],
  },
  {
    id: 'super',
    title: 'Software Engineer',
    company: 'Super Technologies',
    short: 'Super Tech.',
    place: 'Zagreb, Croatia',
    start: 2025,
    end: null,
    desc: 'Building player-facing products in the sports betting industry, focused on generosity and loyalty experiences and the communications that support them.',
    responsibilities: [
      'Taking broad technical ownership of complex frontend initiatives, shaping the approach and driving delivery from implementation through quality checks and release.',
      'Leading frontend work across player-facing web experiences and internal tools, partnering with Product, Backend, Data, QA and Compliance on cross-functional, multi-market delivery.',
      'Building reusable frontend foundations and shared patterns that improve delivery efficiency and support consistent experiences across platforms.',
      'Improving performance, accessibility and maintainability; share technical guidance through reviews, documentation and mentoring, and help unblock work beyond the immediate team.',
      'AI adoption: bringing AI-assisted development tools such as Claude and Cursor into everyday engineering workflows.',
    ],
    stack: ['Vue', 'React', 'Node', 'Elixir', 'Kafka', 'GitHub', 'Claude', 'Cursor'],
  },
  {
    id: 'productive',
    title: 'Frontend Tech Lead',
    company: 'Productive.io',
    short: 'Productive',
    place: 'Zagreb, Croatia',
    start: 2022,
    end: 2024,
    desc: 'Tech-lead in a product team responsible for invoices and everything related.',
    responsibilities: [
      'Assisting in hiring and technically assessing new team members',
      'Onboarding of new team members',
      'Mentoring more junior team members',
      'Reviewing requirements and documenting technical specifications',
      'Providing time and complexity estimations',
      'Sprint planning and backlog triage',
      'Leading feature development from conception to release',
      'Conducting code reviews to ensure high quality and standards',
    ],
    stack: ['TypeScript', 'Ember', 'Node', 'Ruby', 'RoR', 'GitHub', 'AWS'],
  },
  {
    id: 'silversurfer7',
    title: 'Senior Frontend Developer',
    company: 'Silversurfer7 GmbH',
    short: 'Silversurfer7',
    place: 'Cologne, Germany (remote)',
    start: 2017,
    end: 2022,
    desc: 'Working on large-scale projects in the travel industry.',
    responsibilities: [
      'Assisting in hiring and onboarding new contractors',
      'Collaborating with team members in pair-programming sessions',
      'Reviewing requirements and documenting technical specifications',
      'Providing complexity estimations',
      'Creating and maintaining reusable UI libraries',
      'Developing new features for a whitelabel product',
      'Conducting code reviews to ensure high quality and standards',
      'Taking part in retrospective meetings to identify areas for improvement',
    ],
    stack: ['TypeScript', 'Vue', 'Nuxt', 'Node', 'GitLab', 'AWS'],
  },
  {
    id: 'no42',
    title: 'Senior Frontend Developer',
    company: 'No42 Ltd.',
    short: 'No42',
    place: 'Zagreb, Croatia',
    start: 2016,
    end: 2017,
    desc: 'Developing websites with focus on implementing new technologies and improving the build process.',
    responsibilities: [
      'Providing time and complexity estimations',
      'Developing frontends for presentational websites with an emphasis on performance and aesthetics',
      'Mentoring junior team members',
      'Conducting code reviews to ensure high quality and standards',
    ],
    stack: ['JavaScript', 'Gulp', 'Preact', 'Vue', 'Python', 'Django'],
  },
  {
    id: 'nivas',
    title: 'Frontend Developer',
    company: 'Nivas Ltd.',
    short: 'Nivas',
    place: 'Zagreb, Croatia',
    start: 2013,
    end: 2016,
    desc: 'Building and maintaining various presentational websites with the focus on implementing smooth animations and accessible user interfaces.',
    responsibilities: [],
    stack: ['HTML', 'CSS', 'JavaScript', 'Gulp', 'GreenSock', 'jQuery', 'PHP'],
  },
  {
    id: 'krikstudio',
    title: 'Web developer',
    company: 'Krikstudio',
    short: 'Krikstudio',
    place: 'Zagreb, Croatia',
    start: 2012,
    end: 2012,
    desc: 'Building and maintaining both static and WordPress websites.',
    responsibilities: [],
    stack: ['HTML', 'CSS', 'JavaScript', 'jQuery', 'PHP', 'WordPress'],
  },
  {
    id: 'unicolor',
    title: 'Web developer',
    company: 'Unicolor',
    short: 'Unicolor',
    place: 'Zagreb, Croatia',
    start: 2010,
    end: 2011,
    desc: 'Building and maintaining websites built around a custom CMS.',
    responsibilities: [],
    stack: ['HTML', 'CSS', 'PHP'],
  },
];

/**
 * Walk the roles in the order they started and record which technologies each
 * one introduced. This is the only data behind the route profile's height.
 */
function withAddedStack(list: Role[]): RoleWithAdded[] {
  const chronological = [...list].sort(
    (a, b) => a.start - b.start || Number(!!a.parallel) - Number(!!b.parallel),
  );
  const seen = new Set<string>();
  const byId = new Map<string, RoleWithAdded>();

  for (const role of chronological) {
    // Parallel roles (Fenom) don't contribute to the count.
    const added = role.parallel ? [] : role.stack.filter((tech) => !seen.has(tech));
    added.forEach((tech) => seen.add(tech));
    byId.set(role.id, { ...role, added, total: seen.size });
  }

  return list.map((role) => byId.get(role.id)!);
}

export const roles = withAddedStack(source);
export const careerStartYear = Math.min(...roles.map((role) => role.start));
export const totalTechnologies = Math.max(...roles.map((role) => role.total));
