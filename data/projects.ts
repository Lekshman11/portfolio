export type Project = {
  slug: string;
  name: string;
  description: string;
  technologies: readonly string[];
  image: string;
  color: string;
  imagePosition?: string;
};
export const projects: readonly Project[] = [
  {
    slug: 'muraicare',
    name: 'MuraiCare',
    description: 'A digital queue for clinics.',
    technologies: ['React', 'TypeScript', 'Supabase'],
    image: '/assets/projects/muraicare.webp',
    color: '#214344',
    imagePosition: 'right center',
  },
  {
    slug: 'smartfood-ai',
    name: 'SmartFood AI',
    description: 'A multi-role food platform with AI recommendations.',
    technologies: ['Java', 'Spring Boot', 'Gemini API', 'MySQL'],
    image: '/assets/projects/smartfood.webp',
    color: '#6b4731',
  },
  {
    slug: 'lexguard-ai',
    name: 'LexGuard AI',
    description: 'Legal document review with retrieval-augmented AI.',
    technologies: ['Python', 'Flask', 'TF-IDF retrieval', 'MySQL'],
    image: '/assets/projects/lexguard.webp',
    color: '#333f43',
  },
  {
    slug: 'equival',
    name: 'EquiVal',
    description: 'Property valuation built during my full-stack internship.',
    technologies: ['Full-stack development', 'Property data'],
    image: '/assets/projects/equival.webp',
    color: '#5e685b',
  },
  {
    slug: 'policy-desk',
    name: 'PolicyDesk',
    description: 'Access-controlled policy Q&A and human-confirmed helpdesk triage.',
    technologies: ['Python', 'FastAPI', 'RAG', 'SQLite'],
    image: '',
    color: '#3c5650',
  },
  {
    slug: 'cloudvault',
    name: 'CloudVault',
    description: 'Cloud file storage, built and tested locally.',
    technologies: ['React', 'Flask', 'Docker', 'Google Cloud Storage'],
    image: '/assets/projects/cloudvault.webp',
    color: '#46505a',
  },
];
