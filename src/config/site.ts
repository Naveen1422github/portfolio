// Single source of personal data. Empty string = "not provided yet" → the UI hides it.
export const site = {
  name: 'Naveen Prajapati',
  initials: 'NP',
  title: 'Full-stack engineer — I notice a problem, build the fix, and ship it.',
  description:
    'Portfolio of Naveen Prajapati, a full-stack engineer who builds practical tools: AI agent infrastructure, offline-first apps and browser extensions.',
  location: 'India (IST) · open to remote',
  photo: '', // TODO(naveen): put a square JPG (≤200 KB) at public/photo.jpg and set '/photo.jpg'
  cvUrl: '', // TODO(naveen): put PDF at public/cv.pdf and set '/cv.pdf'
  email: '', // TODO(naveen)
  links: {
    github: '', // TODO(naveen): https://github.com/Naveen1422github
    linkedin: '', // TODO(naveen)
  },
  web3formsKey: '', // TODO(naveen): access key from web3forms.com (public by design)
  about: [
    'I build practical tools — from a shared-memory system for AI coding agents to offline-first apps people use every day.',
    'At work I build a multi-tenant HR platform; on my own time I ship small products that solve problems I actually have.',
    'I like owning a problem end to end: understand it, design the fix, ship it, and keep it running.',
  ],
  tech: ['TypeScript', 'Angular', 'Node.js', 'Astro', 'MongoDB', 'SQLite', 'PWA', 'MCP / AI agents'],
  experience: {
    company: 'Ingenx Technology Pvt. Ltd.',
    role: 'Software Engineer', // TODO(naveen): confirm exact title
    start: '', // TODO(naveen): e.g. '2023'
    bullets: [
      'Multi-tenant HR SaaS — Angular 17 frontend with 15 Node.js microservices.',
      'Built a custom reports query engine and a configurable approval workflow engine.',
      'Built an AI assistant that performs actions inside the app.',
    ],
  },
} as const;
