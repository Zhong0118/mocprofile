import type { Person, ResearchDirection } from '../types';

// Sources: GitHub public profile of Zhong0118 (name "mocX", blog field) — see docs/content-audit.md.
export const person: Person = {
  id: 'zhong0118',
  displayName: 'mocX',
  handle: 'Zhong0118',
  avatar: { src: '/images/mocx-avatar.webp', width: 192, height: 192 },
  email: 'Zx21372128@163.com',
  links: {
    github: 'https://github.com/Zhong0118',
    blog: 'https://www.moclab.top',
  },
};

// Research & engineering directions. Each one points at public work that backs it.
export const directions: ResearchDirection[] = [
  { id: 'local-tools', projectIds: ['pinnote', 'sandglass', 'workstack', 'neoread'] },
  { id: 'agent-security', projectIds: ['agentguard-chain', 'aigc-detector'] },
  { id: 'multi-agent', projectIds: ['evoteam', 'mars'] },
];
