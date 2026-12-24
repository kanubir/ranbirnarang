// Resume content: the single source for the /resume page (and the PDF printed from it).
// Everything here is public, in the repo and on the site, so no phone number, personal email,
// home address, or confidential employer details.

/** A month written as "YYYY-MM", e.g. "2019-08". */
type YearMonth = `${number}-${number}`;

export interface Experience {
  role: string;
  company: string;
  start: YearMonth;
  end: YearMonth | 'present';
  highlights: string[]; // what I built or led, and the impact
}

/** Something I founded or build myself, outside an employer (shown in its own "Projects" section). */
export interface Project {
  role: string;
  name: string;
  start: YearMonth;
  end: YearMonth | 'present';
  highlights: string[];
}

export interface Education {
  degree: string;
  school: string;
  start: YearMonth;
  end: YearMonth;
}

export interface Certification {
  name: string;
  issuer: string;
  issued: YearMonth;
  expires?: YearMonth;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Resume {
  location: string;
  summary: string[];
  projects: Project[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  skills: SkillGroup[];
}

export const resume: Resume = {
  location: 'Toronto, ON',

  summary: [
    'Technical Lead with 13+ years of experience designing and developing high-volume backend systems supporting millions of users across customer-facing platforms.',
    'Strong background in distributed systems, microservices, and event-driven architecture, focused on building reliable and maintainable applications.',
    'Proven ability to lead and mentor engineering teams, contributing across system design, development, performance optimization, and delivery of production-grade software solutions.',
    'Hands-on experience designing and delivering enterprise Generative AI solutions, including RAG-based knowledge retrieval systems, using LangChain, the OpenAI API, and vector databases.',
  ],

  // Newest first.
  projects: [
    {
      role: 'Founder & Developer',
      name: 'Upskill to AI',
      start: '2026-08',
      end: 'present',
      highlights: [],
    },
  ],
  // Newest first.
  experience: [
    {
      role: 'Senior Software Consultant',
      company: 'Lifemark (a Loblaw company)',
      start: '2026-08',
      end: '2026-10',
      highlights: [],
    },
    {
      role: 'Technical Lead / Application Architect',
      company: 'Bell Canada',
      start: '2024-08',
      end: '2026-06',
      highlights: [],
    },
    {
      role: 'Technical Lead / Application Architect',
      company: 'IBM',
      start: '2019-08',
      end: '2024-08',
      highlights: [],
    },
    {
      role: 'Full Stack .NET Developer',
      company: 'IIMSWISS Corp',
      start: '2018-04',
      end: '2019-08',
      highlights: [],
    },
    {
      role: 'Software Developer',
      company: 'Ansh Systems',
      start: '2017-06',
      end: '2018-01',
      highlights: [],
    },
    {
      role: 'Software Engineer',
      company: "Grocer's Point",
      start: '2016-06',
      end: '2017-05',
      highlights: [],
    },
    {
      role: 'Software Engineer',
      company: 'Newgen Software',
      start: '2013-07',
      end: '2016-05',
      highlights: [],
    },
  ],

  education: [
    {
      degree: 'Bachelor of Engineering in Computer Science and Engineering',
      school: 'Chitkara University',
      start: '2009-08',
      end: '2013-06',
    },
  ],

  // None listed for now; the page hides this section while it's empty.
  certifications: [],

  skills: [
    { name: 'Programming Languages', skills: ['C#', 'Python', 'JavaScript', 'HTML', 'CSS'] },
    {
      name: 'Frameworks & Libraries',
      skills: [
        'ASP.NET (Web API, MVC, Razor Pages, Web Forms)',
        '.NET Core',
        'FastAPI',
        'Entity Framework',
        'ADO.NET',
        'SignalR',
        'Hot Chocolate',
        'xUnit',
        'Moq',
        'jQuery',
        'Bootstrap',
        'RequireJS',
        'Kendo UI',
      ],
    },
    { name: 'API & Integration Technologies', skills: ['REST API', 'GraphQL API', 'Kafka'] },
    {
      name: 'Databases & Datastores',
      skills: [
        'MS SQL Server',
        'Oracle RDBMS',
        'PostgreSQL',
        'Redis',
        'Red Hat Data Grid',
      ],
    },
    {
      name: 'Cloud & Infrastructure',
      skills: [
        'OpenShift (Kubernetes)',
        'Azure (App Service, Functions, Cosmos DB, Blob Storage, Front Door and CDN)',
        'Docker',
        'Terraform',
      ],
    },
    { name: 'Observability & Monitoring', skills: ['OpenTelemetry', 'Dynatrace', 'Serilog'] },
    {
      name: 'AI & AI-Assisted Development',
      skills: [
        'LLMs',
        'Claude API',
        'OpenAI API',
        'LangChain',
        'Retrieval-Augmented Generation (RAG)',
        'Vector Databases (FAISS)',
        'Vector Embeddings',
        'Agent-Based Workflows',
        'Claude Code',
        'GitHub Copilot',
      ],
    },
    {
      name: 'DevOps & Version Control',
      skills: [
        'CI/CD',
        'GitHub Actions',
        'Git',
        'GitHub',
        'GitLab',
        'Azure DevOps (Boards, Pipelines, Repos, Test Plans, Artifacts)',
        'VSTS',
        'TFS',
        'SVN',
      ],
    },
    {
      name: 'Tools',
      skills: [
        'Visual Studio',
        'Visual Studio Code',
        'Postman',
        'Chrome Developer Tools',
        'Draw.io',
        'Excalidraw',
        'Miro',
        'Jira',
        'Confluence',
        'Trello',
        'Bugzilla',
      ],
    },
    {
      name: 'Core Competencies',
      skills: [
        'System Design',
        'Application Design and Architecture',
        'Distributed Systems',
        'Microservices',
        'Event-Driven Architecture',
        'Cloud-Native Development',
        'Performance Optimization',
        'Observability',
        'Technical Leadership',
        'Agile/Scrum (Certified SAFe® 5 Practitioner)',
        'DevOps Automation',
        'AI/GenAI Prototyping',
      ],
    },
  ],
};
