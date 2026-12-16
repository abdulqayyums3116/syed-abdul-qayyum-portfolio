export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  duration: string;
  type: 'full-time' | 'internship' | 'freelance';
  description: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export const experiences: Experience[] = [
  {
    id: 'codesquad-team-lead',
    title: 'Team Lead – Full Stack & AI Automation',
    company: 'CodeSquad.ai',
    location: 'Lahore, Pakistan',
    duration: 'Apr 2026 – Present',
    type: 'full-time',
    description:
      'Leading a cross-functional team of 6 while staying hands-on across full-stack development, AI automation, and the company\'s content operations.',
    responsibilities: [
      'Lead a cross-functional team of 6 — developers, automation specialists, content and SEO specialists, and sales executives — handling task allocation, progress tracking, code reviews, and mentoring',
      'Manage 4 client-facing projects simultaneously, owning requirement gathering, client communication, timelines, and delivery from kickoff to deployment',
      'Oversee the company\'s content management across website, blog, social media, and YouTube, including the content calendar and publishing workflows',
      'Stay hands-on in full-stack development (React.js, Next.js, TypeScript, Django, FastAPI, PostgreSQL) and n8n / Make.com automation for client projects',
      'Set documentation standards and best practices for automation, design, and development workflows'
    ],
    technologies: [
      'Team Leadership',
      'Project Management',
      'React.js',
      'Next.js',
      'TypeScript',
      'Django',
      'FastAPI',
      'PostgreSQL',
      'n8n',
      'Make.com'
    ],
    achievements: [
      'Scaled delivery by leading a 6-member cross-functional team',
      'Delivered 4 client-facing projects in parallel from kickoff to deployment',
      'Standardized documentation and best practices across the team'
    ]
  },
  {
    id: 'codesquad-fullstack-ai',
    title: 'Full Stack Developer & AI Automation Engineer',
    company: 'CodeSquad.ai',
    location: 'Lahore, Pakistan',
    duration: 'Apr 2024 – Mar 2026',
    type: 'full-time',
    description:
      'Built scalable full-stack applications, intelligent automation workflows, and automated digital marketing operations across the full product and growth lifecycle.',
    responsibilities: [
      'Developed and maintained scalable full-stack web applications with React.js, Next.js, TypeScript, Tailwind CSS, Django, and FastAPI — from PostgreSQL database design to deployment',
      'Built and deployed intelligent automation workflows using n8n and Make.com to connect APIs and automate repetitive business processes, improving team productivity and operational efficiency',
      'Designed user-centric interfaces by creating wireframes, user flows, and interactive prototypes in Figma and Adobe XD, then converted them into pixel-perfect, responsive production code with React.js and Vite',
      'Executed end-to-end digital marketing — SEO, AEO, and GEO strategies, blog and social media content, and Google Ads tracked in Google Analytics — and architected a custom CRM centralizing marketing workflows, client communication, content scheduling, and reporting',
      'Began as a Frontend Development Intern and UI/UX Designer, turning Figma and Adobe XD mockups into responsive, cross-browser interfaces and shaping user flows and component design across multiple projects'
    ],
    technologies: [
      'React.js',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'Django',
      'FastAPI',
      'PostgreSQL',
      'n8n',
      'Make.com',
      'Figma',
      'Adobe XD',
      'SEO',
      'Google Ads',
      'CRM'
    ],
    achievements: [
      'Delivered scalable full-stack products from database to deployment',
      'Unified development, automation, and digital marketing into one automated growth pipeline',
      'Grew from Frontend Intern & UI/UX Designer into a full-stack automation engineer'
    ]
  },
  {
    id: 'turing-llm-java-developer',
    title: 'LLM Java Developer (Short Term Agreement)',
    company: 'Turing Enterprises, Inc.',
    location: 'Remote (United States)',
    duration: 'Dec 2025 – Mar 2026',
    type: 'freelance',
    description:
      'Designed, built, and optimized scalable Java applications with global remote engineering teams to support LLM training and evaluation.',
    responsibilities: [
      'Designed, built, and optimized scalable Java applications with global remote engineering teams, writing clean, well-documented, and maintainable code',
      'Solved complex technical problems across diverse domains and explained technical reasoning through code documentation and online collaboration tools',
      'Applied generative AI tools and prompt engineering to improve productivity and deliver work on time'
    ],
    technologies: [
      'Java',
      'Generative AI',
      'Prompt Engineering',
      'LLM Integration',
      'Problem Solving'
    ],
    achievements: [
      'Delivered clean, maintainable Java solutions on time with global teams',
      'Solved complex problems across diverse technical domains',
      'Boosted productivity using generative AI and prompt engineering'
    ]
  },
  {
    id: 'turing-ai-video-annotation',
    title: 'AI Video Annotation Specialist (Short Term Agreement)',
    company: 'Turing Enterprises, Inc.',
    location: 'Remote (United States)',
    duration: 'Sep 2025 – Nov 2025',
    type: 'freelance',
    description:
      'Annotated robotic task videos to build high-quality machine learning datasets for AI model training.',
    responsibilities: [
      'Annotated robotic task videos to build high-quality machine learning datasets for AI model training',
      'Identified robotic objectives, movement sequences, and success and failure outcomes to improve model accuracy',
      'Delivered precise, timestamped annotations and maintained accuracy through structured quality assurance reviews'
    ],
    technologies: [
      'Machine Learning',
      'AI Data Annotation',
      'Quality Assurance',
      'Dataset Curation'
    ],
    achievements: [
      'Maintained high annotation quality standards',
      'Contributed to reliable AI training datasets',
      'Supported model accuracy improvements through precise labeling'
    ]
  },
  {
    id: 'concordia-ai-automation-instructor',
    title: 'AI Automation Instructor',
    company: 'Concordia College',
    location: 'Lahore, Pakistan',
    duration: 'Jul 2025 – Sep 2025',
    type: 'full-time',
    description:
      'Designed and delivered a 2-month AI Automation course focused on practical workflow automation and digital entrepreneurship.',
    responsibilities: [
      'Designed and taught a 2-month AI Automation course on n8n, Make.com, and real-world workflow automation',
      'Taught students to build no-code n8n workflows connecting APIs, databases, and third-party services',
      'Guided students in setting up freelancing profiles and monetizing automation skills'
    ],
    technologies: [
      'n8n',
      'Make.com',
      'API Integration',
      'Workflow Design'
    ],
    achievements: [
      'Successfully delivered a complete cohort-based training program',
      'Enabled students to build job-ready automation solutions',
      'Bridged no-code automation skills with market-focused outcomes'
    ]
  },
  {
    id: 'codesquad-software-ai-intern',
    title: 'Software Development & AI Intern',
    company: 'CodeSquad.ai',
    location: 'Lahore, Pakistan',
    duration: 'Sep 2022 – Oct 2023',
    type: 'internship',
    description:
      'Built responsive frontend interfaces, performed QA testing, and studied AI/ML fundamentals across practice projects.',
    responsibilities: [
      'Built responsive, mobile-first web pages using HTML5, CSS3, JavaScript, Bootstrap, and Tailwind CSS, and tested layouts across browsers and screen sizes',
      'Developed component-based React.js and JavaScript interfaces connected to REST APIs',
      'Applied UI/UX design principles — wireframing, user flows, and prototyping — to practice projects',
      'Performed Software Quality Assurance (QA) testing: wrote test cases, reported bugs, and verified fixes',
      'Studied Artificial Intelligence, Machine Learning, Deep Learning, and LLM model training fundamentals'
    ],
    technologies: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Bootstrap',
      'Tailwind CSS',
      'React.js',
      'REST APIs',
      'QA Testing'
    ],
    achievements: [
      'Delivered responsive, cross-browser frontend interfaces',
      'Strengthened product quality through structured QA testing',
      'Built foundations in AI, ML, and Deep Learning'
    ]
  }
];

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  duration: string;
  grade?: string;
  description?: string;
}

export const education: Education[] = [
  {
    id: 'bsc-information-engineering',
    degree: 'Bachelor of Science in Information Engineering Technology',
    institution: 'Superior University',
    location: 'Lahore, Pakistan',
    duration: '2021 – 2025',
    grade: '3.42 / 4.0 GPA',
    description:
      'Comprehensive program covering software engineering, web development, database management, and emerging technologies.'
  },
  {
    id: 'intermediate-ics',
    degree: 'Intermediate in Computer Science (ICS)',
    institution: 'Riphah International College',
    location: 'Lahore, Pakistan',
    duration: '2019 – 2021',
    grade: '765 / 1100',
    description:
      'Focus on Mathematics, Computer Science, and Physics with strong analytical and problem-solving foundation.'
  },
  {
    id: 'matriculation-science',
    degree: 'Matriculation in Science',
    institution: 'Al-Samnan High School',
    location: 'Lahore, Pakistan',
    duration: '2017 – 2019',
    grade: '836 / 1100',
    description:
      'Science stream with emphasis on Mathematics, Physics, Chemistry, and Computer Science.'
  }
];
