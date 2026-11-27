import type { SkillGroup } from '../types';

// Skills listed only where a public project or repository uses them (tech stacks in
// projects.ts, languages in repositories.ts). No proficiency levels or percentages.
export const skills: SkillGroup[] = [
  {
    id: 'languages',
    skills: [
      { id: 'python', name: 'Python', projectIds: ['agentguard-chain', 'evoteam', 'mars', 'aigc-detector', 'paper-reader-skill', 'examsetting'] },
      { id: 'typescript', name: 'TypeScript', projectIds: ['pinnote', 'sandglass', 'neoread', 'examsetting', 'multi-tenant-crm-builder'] },
      { id: 'rust', name: 'Rust', projectIds: ['pinnote', 'sandglass'] },
      { id: 'swift', name: 'Swift', projectIds: ['workstack'] },
      { id: 'go', name: 'Go', projectIds: ['neoread'] },
    ],
  },
  {
    id: 'frontend-desktop',
    skills: [
      { id: 'tauri', name: 'Tauri 2', projectIds: ['pinnote', 'sandglass'] },
      { id: 'swiftui', name: 'SwiftUI / AppKit', projectIds: ['workstack'] },
      { id: 'svelte', name: 'SvelteKit', projectIds: ['pinnote'] },
      { id: 'react', name: 'React', projectIds: ['sandglass', 'neoread'] },
      { id: 'electron', name: 'Electron', projectIds: ['neoread'] },
      { id: 'vue', name: 'Vue 3', projectIds: ['examsetting', 'richeditor'] },
      { id: 'nextjs', name: 'Next.js', projectIds: ['multi-tenant-crm-builder'] },
      { id: 'streamlit', name: 'Streamlit', projectIds: ['agentguard-chain'] },
    ],
  },
  {
    id: 'backend-data',
    skills: [
      { id: 'fastapi', name: 'FastAPI', projectIds: ['mars'] },
      { id: 'flask', name: 'Flask', projectIds: ['examsetting', 'richeditor'] },
      { id: 'nestjs', name: 'NestJS', projectIds: ['multi-tenant-crm-builder'] },
      { id: 'pydantic', name: 'Pydantic', projectIds: ['evoteam', 'mars'] },
      { id: 'sqlite', name: 'SQLite', projectIds: ['sandglass', 'examsetting', 'evoteam', 'mars'] },
      { id: 'prisma', name: 'Prisma', projectIds: ['multi-tenant-crm-builder'] },
      { id: 'postgresql', name: 'PostgreSQL', projectIds: ['multi-tenant-crm-builder'] },
      { id: 'mongodb', name: 'MongoDB', projectIds: ['richeditor'] },
    ],
  },
  {
    id: 'agents-prototypes',
    skills: [
      { id: 'openjiuwen', name: 'openJiuwen Core', projectIds: ['evoteam'] },
      { id: 'agent-skill', name: 'Agent Skill', projectIds: ['paper-reader-skill'] },
      { id: 'react-agent', name: 'ReAct Agent', projectIds: ['evoteam'] },
    ],
  },
];
