import type { Repository, SourceNote } from '../types';

// One record per public, non-fork repository under Zhong0118 that backs a listed project.
// Stars, forks and traffic are not recorded. `license` is only set when a LICENSE file exists.
const github: SourceNote = {
  label: 'GitHub repository metadata',
  url: 'https://api.github.com/users/Zhong0118/repos',
  retrievedAt: '2026-11-27',
};

const repo = (
  id: string,
  name: string,
  createdAt: string,
  languages: string[],
  projectIds: string[],
  extra: Partial<Pick<Repository, 'release' | 'license'>> = {},
): Repository => ({
  id,
  owner: 'Zhong0118',
  name,
  url: `https://github.com/Zhong0118/${name}`,
  languages,
  projectIds,
  createdAt,
  archived: false,
  fork: false,
  source: github,
  ...extra,
});

export const repositories: Repository[] = [
  repo('pinnote', 'PinNote', '2026-05-18', ['Svelte', 'Rust', 'TypeScript'], ['pinnote'], {
    release: 'https://github.com/Zhong0118/PinNote/releases',
  }),
  repo('sandglass', 'sandglass', '2026-11-27', ['TypeScript', 'Rust'], ['sandglass'], {
    release: 'https://github.com/Zhong0118/sandglass/releases',
    license: 'MIT',
  }),
  repo('workstack', 'workstack', '2026-11-13', ['Swift'], ['workstack'], {
    release: 'https://github.com/Zhong0118/workstack/releases',
  }),
  repo('examsetting', 'examSetting', '2024-08-06', ['Python', 'Vue', 'TypeScript'], ['examsetting']),
  repo('agentguard-chain', 'AgentGuard-Chain', '2026-06-24', ['Python'], ['agentguard-chain']),
  repo('evoteam', 'EvoTeam', '2026-09-02', ['Python'], ['evoteam']),
  repo('mars', 'MARS', '2026-05-02', ['Python'], ['mars']),
  repo('aigc-detector', 'aigc_detector', '2026-05-28', ['Python'], ['aigc-detector']),
  repo('paper-reader-skill', 'paper-reader-skill', '2026-09-16', ['Python'], ['paper-reader-skill'], {
    license: 'MIT',
  }),
  repo('multi-tenant-crm-builder', 'multi-tenant-CRM-builder', '2026-08-19', ['TypeScript'], [
    'multi-tenant-crm-builder',
  ]),
  repo('richeditor', 'RichEditor', '2024-06-28', ['Vue', 'Python'], ['richeditor']),
];
