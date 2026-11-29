// Single source of personal data. Empty string = "not provided yet" → the UI hides it.
export const site = {
  name: 'Naveen Prajapati',
  initials: 'NP',
  title: 'AI engineer: I build LLM systems, measure them on real data, and ship them.',
  description:
    'Portfolio of Naveen Prajapati, an AI engineer building RAG, tool-calling agents, speech AI and LLM evaluation in Python and Node.js.',
  location: 'Gurugram, India (IST) · open to remote',
  photo: '/photo.jpg',
  cvUrl: '/Naveen_Prajapati_Resume.pdf',
  email: 'prajapatinaveen279@gmail.com',
  links: {
    github: 'https://github.com/Naveen1422github',
    linkedin: 'https://www.linkedin.com/in/naveen-prajapati-91510a166/',
  },
  web3formsKey: '056ea81a-7e1b-4212-b0ce-747bd4f2528a', // public by design: it only lets people send mail to me
  about: [
    'I build LLM systems in Python and Node.js: RAG, tool-calling agents, speech AI and evaluation. I measure models on real data, and I keep anything that can be computed exactly in code, with validation and fallbacks around the LLM.',
    "At Ingenx I built the company's first RAG chatbot and an AI timesheet autofill, on top of 2.5 years of production backend work on a multi-tenant HR platform.",
    'On my own time I build AI tools I use every day: a local voice assistant, a memory server for AI coding agents, and a secrets vault that lets agents use keys without seeing them.',
  ],
  tech: [
    'Python',
    'TypeScript',
    'RAG',
    'AI agents / tool calling',
    'LLM evaluation',
    'MCP',
    'AWS Bedrock',
    'Speech AI (STT / TTS)',
    'Node.js',
    'MongoDB Atlas Vector Search',
    'AWS',
  ],
  experience: {
    company: 'Ingenx Technology Pvt. Ltd.',
    role: 'Consultant, AI / Backend Engineer',
    start: 'June 2024',
    bullets: [
      "Built the company's first LLM chatbot: RAG over HR policy documents (chunking, embeddings, MongoDB Atlas vector search, Gemini).",
      'Built an AI timesheet autofill: the LLM picks the project and task and asks when something is ambiguous, while code computes every date and hour. Cut tokens per request from about 3,300 to 2,100 to fit an 8,000 tokens-per-minute limit.',
      'Designed an LLM resume parser: rules-first extraction, an LLM layer behind a feature flag, validation, and a fallback to the rule-based result on errors or timeouts.',
      'Security-reviewed a production LLM assistant for prompt injection and access control: a 117-case test plan and 21 defects mapped to code.',
      'Cut the AWS bill 36% by moving 21 of 23 microservices from ECS Fargate to EC2 with zero downtime.',
      'Own the timesheet module end to end, and built a config-driven reporting engine used across five modules.',
    ],
  },
} as const;
