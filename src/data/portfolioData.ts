export interface ProjectItem {
  id: string;
  title: string;
  category: 'Full-Stack' | 'AI / ML' | 'Fintech & Voice';
  tagline: string;
  problem: string;
  role: string;
  techStack: string[];
  liveUrl?: string;
  liveLabel?: string;
  githubUrl: string;
  paperUrl?: string;
  resultOrLearning: string;
  accent: 'light' | 'dark';
  previewType: 'speaksmart' | 'evenly' | 'dukaan' | 'mandi' | 'santra';
  screenshotSrc?: string;
  metrics: { label: string; value: string }[];
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface InternshipItem {
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  highlights: string[];
  letterUrl?: string;
  isTemplateSlot?: boolean;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  certificatePdfUrl?: string;
  skills: string[];
  isTemplateSlot?: boolean;
}

export interface JourneyMilestone {
  step: string;
  period: string;
  title: string;
  subtitle: string;
  description: string;
  linkUrl?: string;
  linkLabel?: string;
}

export interface AchievementItem {
  title: string;
  context: string;
  outcome: string;
  year: string;
  badge: string;
  url?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface WriteupItem {
  title: string;
  type: 'White Paper (DOI)' | 'Architecture Note' | 'Engineering Write-up';
  date: string;
  summary: string;
  url?: string;
  actionLabel: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export const portfolioData = {
  profile: {
    name: 'Sanjana Gudwar',
    initials: 'SG',
    headlineTop: 'Sanjana Gudwar',
    headlineAccent: 'I build reliable software.',
    positioning:
      'Full-stack developer focused on backend systems, clean interfaces, and scalable applications.',
    location: 'Yavatmal, Maharashtra, India',
    phone: '+91 8626057735',
    availability: 'Open to Internships & Full-Stack / AI Engineering Roles',
    photoUrl: '/sanjana-photo.jpg',
    email: 'sanjanagudwar@gmail.com',
    web3formsAccessKey: '', // Free 250/mo direct Gmail delivery: get key at https://web3forms.com/#start
    resumePdfUrl: '', // Upgrade: add '/Sanjana_Gudwar_Resume.pdf' inside public/ (built-in Printable PDF Resume is active right now)
    aboutStory: [
      'I am a 3rd-year B.Tech Computer Engineering student at Jagadambha College of Engineering & Technology, Yavatmal (Autonomous • SGBAU), pairing core Java and Data Structures fundamentals with Python, React/TypeScript, and prompt engineering to build dependable web software.',
      'Across hackathons, startup competitions, and independent builds, I focus on spotting practical gaps and shipping complete solutions—combining thoughtful product design and clear user interfaces with scalable backend systems.',
    ],
    stats: [
      { value: '5', label: 'End-to-End Projects' },
      { value: '3', label: 'Live Deployed Apps' },
      { value: '1', label: 'Published Zenodo DOI' },
      { value: '27+', label: 'Automated Tests' },
    ],
  },

  socials: {
    github: 'https://github.com/sanjanagudwar-design',
    linkedin: 'https://www.linkedin.com/in/sanjana-gudwar-70a308360',
    leetcode: 'https://leetcode.com/u/sanjanagudwar/',
    instagram: 'https://www.instagram.com/sanjana_gudwar/',
    geeksforgeeks: '',
  },

  skillGroups: [
    {
      id: 'languages',
      title: 'Languages',
      subtitle: 'Core programming & query languages',
      items: ['Java', 'Python', 'JavaScript', 'SQL'],
    },
    {
      id: 'frontend',
      title: 'Frontend',
      subtitle: 'UI markup, styling & components',
      items: ['HTML5', 'CSS3', 'React', 'Tailwind CSS'],
    },
    {
      id: 'backend',
      title: 'Backend',
      subtitle: 'APIs & server-side development',
      items: ['Spring Boot', 'REST APIs', 'Node.js'],
    },
    {
      id: 'databases',
      title: 'Databases',
      subtitle: 'NoSQL & cloud persistence',
      items: ['MongoDB', 'Firebase'],
    },
    {
      id: 'tools',
      title: 'Tools & Platforms',
      subtitle: 'Version control, containers & deployment',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Netlify', 'Base44', 'Docker'],
    },
    {
      id: 'aiml',
      title: 'AI & Prompting',
      subtitle: 'LLMs & AI API integration',
      items: ['Prompt Engineering', 'Claude API', 'Gemini API', 'OpenAI API'],
    },
    {
      id: 'design',
      title: 'Design',
      subtitle: 'UI & visual tools',
      items: ['Figma', 'Canva', 'Adobe Photoshop / Illustrator'],
    },
    {
      id: 'marketing',
      title: 'Digital Marketing',
      subtitle: 'Search visibility',
      items: ['SEO'],
    },
    {
      id: 'corecs',
      title: 'Core CS',
      subtitle: 'Problem solving foundations',
      items: ['DSA (Java)'],
    },
  ] as SkillGroup[],

  projects: [
    {
      id: 'speaksmart',
      title: 'SpeakSmart',
      category: 'Fintech & Voice',
      tagline: 'Voice-first English-to-English AI fluency studio, mock interviewer, and sound lab.',
      problem:
        'Learners translating mentally from native languages struggle with speaking lag, lack realistic low-latency HR interview practice, and receive generic feedback instead of word-level guidance.',
      role: 'Solo Creator & Full-Stack AI Engineer (Architecture, Voice Pipeline, Serverless AI & Technical White Paper)',
      techStack: ['Vanilla ESM', 'Web Speech API', 'Netlify Functions', 'Google Gemini Flash', 'PWA', 'SVG Radar'],
      liveUrl: 'https://speaksmart-coach.netlify.app/',
      liveLabel: 'Live App (Netlify)',
      githubUrl: 'https://github.com/sanjanagudwar-design/SpeakSmart',
      paperUrl: 'https://doi.org/10.5281/zenodo.25609116',
      resultOrLearning:
        'Shipped live on Netlify with a published Zenodo Technical White Paper (DOI: 10.5281/zenodo.25609116), zero-dependency automated test suite, and LCS grammar diff diagnostics.',
      accent: 'dark',
      previewType: 'speaksmart',
      metrics: [
        { label: 'Workspaces', value: '6 Studio Modes' },
        { label: 'AI Turn Cap', value: '≤16 Words' },
        { label: 'White Paper', value: 'Zenodo DOI' },
      ],
    },
    {
      id: 'evenly',
      title: 'Evenly (Splitwise)',
      category: 'Fintech & Voice',
      tagline: 'Precision INR expense splitter with O(V log V) debt simplification and instant UPI QR settlement.',
      problem:
        'Group trips and flatmates accumulate tangled circular debts and floating-point rounding drift across uneven splits, taxes, and multi-payer receipts.',
      role: 'Lead Full-Stack Architect & Frontend Engineer',
      techStack: ['React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'i18next (EN/MR/HI)', 'Vitest'],
      liveUrl: 'https://sanjanagudwar-design.github.io/Splitwise/',
      liveLabel: 'Live Demo',
      githubUrl: 'https://github.com/sanjanagudwar-design/Splitwise',
      paperUrl: 'https://doi.org/10.5281/zenodo.25608803',
      resultOrLearning:
        'Eliminated floating-point errors using integer paise arithmetic, verified with 27 passing Vitest cases, 0 oxlint errors, Google OAuth 2.0, and a complete OpenAPI 3.0 + Spring Boot spec.',
      accent: 'light',
      previewType: 'evenly',
      metrics: [
        { label: 'Unit Tests', value: '27 Passed' },
        { label: 'Complexity', value: 'O(E + N log N)' },
        { label: 'Locales', value: 'EN / MR / HI' },
      ],
    },
    {
      id: 'dukaan-brain',
      title: 'DukaanBrain',
      category: 'Full-Stack',
      tagline: 'Kinetic operating system for Indian kirana shops: GST billing, inventory, udhaari khata & voice AI.',
      problem:
        'Small retail shops rely on scattered paper notebooks for customer credit (udhaari), manual GST invoices, and reactive stock checks without visibility into daily revenue.',
      role: 'Product Designer & Frontend Developer',
      techStack: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Web Speech (EN/HI/MR)', 'GitHub Actions'],
      liveUrl: 'https://sanjanagudwar-design.github.io/Dukkan-Brain/',
      liveLabel: 'Live App & Tour',
      githubUrl: 'https://github.com/sanjanagudwar-design/Dukkan-Brain',
      paperUrl: 'https://doi.org/10.5281/zenodo.25608983',
      resultOrLearning:
        'Built an end-to-end 10-page retail dashboard featuring an interactive 7-step platform tour, printable GST receipts, automated stock deduction, and CI/CD deployment via GitHub Pages.',
      accent: 'light',
      previewType: 'dukaan',
      metrics: [
        { label: 'Modules', value: '10 Pages' },
        { label: 'Voice Languages', value: 'EN / HI / MR' },
        { label: 'Interactive Tour', value: '7 Steps' },
      ],
    },
    {
      id: 'smart-mandi',
      title: 'Smart Mandi Price Advisor & Market Atlas',
      category: 'AI / ML',
      tagline: 'Agricultural market intelligence ranking optimal mandis by net profit after Haversine freight cost.',
      problem:
        'Farmers often sell at the nearest mandi without visibility into cross-district modal price spreads, freight economics, or official MSP deltas.',
      role: 'Full-Stack & Data Pipeline Developer',
      techStack: ['Python', 'Flask', 'Leaflet.js', 'Chart.js', 'Tailwind CSS', 'AGMARKNET API', 'GeoJSON'],
      githubUrl: 'https://github.com/sanjanagudwar-design/Smart-Mandi',
      paperUrl: 'https://doi.org/10.5281/zenodo.25608889',
      resultOrLearning:
        'Engineered net-return ranking over 51 Indian mandis, 31 crops, and 85,590 historical price records alongside live data.gov.in AGMARKNET integration and state choropleth drill-downs.',
      accent: 'dark',
      previewType: 'mandi',
      metrics: [
        { label: 'Dataset', value: '85,590 Records' },
        { label: 'Coverage', value: '51 Mandis' },
        { label: 'Live Feed', value: 'AGMARKNET' },
      ],
    },
    {
      id: 'santra-scan',
      title: 'SantraScan (संत्रा स्कॅन)',
      category: 'AI / ML',
      tagline: 'AI citrus sapling quality grading, disease diagnostics, and biometric QR passports for nurseries.',
      problem:
        'Citrus nurseries across Vidarbha face planting failures from undetected Huanglongbing, Phytophthora Gummosis, and unverified sapling batches.',
      role: 'Full-Stack & Computer Vision Contributor (Team Leader • Nagpur RISE Cohort)',
      techStack: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'OpenCV', 'SQLAlchemy', 'Python'],
      liveUrl: 'https://youtu.be/f9nw0LOT-00',
      liveLabel: 'Demo Video',
      githubUrl: 'https://github.com/sanjanagudwar-design/Santra-Scan',
      paperUrl: 'https://zenodo.org/records/24650227',
      resultOrLearning:
        'Authored the SantraScan White Paper (Version 1.0, Nov 2026) with Team Build Bridge; combines OpenCV photo quality checks & HSV leaf screening, trilingual (EN/HI/MR) guidance, Open-Meteo weather alerts, and SHA-256 QR batch passports.',
      accent: 'light',
      previewType: 'santra',
      metrics: [
        { label: 'Cohort', value: 'Nagpur RISE' },
        { label: 'Guide', value: 'Trilingual' },
        { label: 'Backend', value: 'FastAPI + CV' },
      ],
    },
  ] as ProjectItem[],

  caseStudy: {
    projectName: 'SpeakSmart',
    subtitle: 'Designing a Privacy-First, Low-Latency Voice Coaching Studio on Serverless Architecture',
    problem:
      'Conventional English learning apps force learners to translate from their native language, rely on heavy paid backends, and interrupt mock interview candidates with long text prompts.',
    approach:
      'Architected a zero-build Vanilla ESM Progressive Web App paired with a secure Netlify serverless gateway (/api/gemini) that enforces strict ≤16-word interviewer turns, single-stream AudioContext metering, and deterministic client-side diagnostics.',
    challenges: [
      'Acoustic stream contention between live speech recognition, waveform metering, and self-audio replay across mobile browsers.',
      'Providing immediate grammar feedback without waiting on extra LLM round-trips—solved via client-side Longest Common Subsequence (LCS) inline visual diffs.',
      'Protecting learner privacy while supporting multi-user devices—solved with SHA-256 local profile isolation and zero server-side PII retention.',
    ],
    result:
      'Deployed live on Netlify with automated test coverage, multimodal MediaRecorder fallback when Web Speech API is unavailable, and formal publication as an IEEE-style Technical White Paper on Zenodo (DOI: 10.5281/zenodo.25195138).',
  },

  internships: [
    {
      role: 'Project Intern — Web / App Developer',
      company: 'Eagle Sora Transcendent Private Limited',
      period: 'Sep 2026 – Dec 2026',
      location: 'Remote (Yavatmal, MH)',
      type: 'Paid Internship',
      highlights: [
        'Working in the Web Development / App Development function on assigned product and engineering deliverables.',
        'Collaborating remotely with the Project Manager with timely reporting and execution under flexible project timelines.',
      ],
      letterUrl: '/Eagle_Sora_Appointment_Letter.pdf',
    },
  ] as InternshipItem[],

  certifications: [
    {
      title: 'Core Java Programming (60 Hours)',
      issuer: 'NICE Computer Education, Yavatmal (ID: COREJAVA/2025-26/M156)',
      date: 'Apr 2026',
      certificatePdfUrl: '/certificates/additional-achievements.pdf#page=2',
      skills: ['Core Java', 'OOP', 'Programming'],
    },
    {
      title: 'Digital Marketing Certified',
      issuer: 'HubSpot Academy (Code: ef6d05a831624538b27af224a2b80971)',
      date: 'Nov 2026',
      certificatePdfUrl: '/certificates/hubspot-digital-marketing.jpg',
      skills: ['Digital Marketing', 'SEO', 'Inbound'],
    },
    {
      title: '30 Days Power BI Micro Course',
      issuer: 'SkillCourse (ID: SC-YRXCVI8XHU)',
      date: 'Nov 2026',
      certificatePdfUrl: '/certificates/skillcourse-powerbi.jpg',
      skills: ['Power BI', 'Data Analytics', 'Dashboards'],
    },
    {
      title: 'Foundations of Prompt Engineering',
      issuer: 'AWS Training & Certification',
      date: 'Nov 2026',
      certificatePdfUrl: '/certificates/aws-prompt-engineering.pdf',
      skills: ['AWS', 'Prompt Engineering'],
    },
    {
      title: 'Fundamentals of Database : What is SQL?',
      issuer: 'Simplilearn SkillUp',
      date: 'Nov 2026',
      credentialUrl: 'https://simpli-web.app.link/e/fQ8gw5gR78b',
      certificatePdfUrl: '/certificates/simplilearn-sql.pdf',
      skills: ['SQL', 'Databases'],
    },
    {
      title: 'Graphic Design Essentials',
      issuer: 'Canva Design School (ID: 4d015a)',
      date: 'Sep 2026',
      certificatePdfUrl: '/certificates/canva-graphic-design.pdf',
      skills: ['Canva', 'Graphic Design'],
    },
    {
      title: 'AI Foundations',
      issuer: 'OpenAI Academy',
      date: 'Sep 2026',
      credentialUrl: 'https://academy.openai.com/public/certificate/3jg024k98i',
      certificatePdfUrl: '/certificates/openai-ai-foundations.pdf',
      skills: ['AI Foundations', 'OpenAI'],
    },
    {
      title: 'GenAI Powered Data Analytics Job Simulation',
      issuer: 'TATA • Forage',
      date: 'Oct 2026',
      certificatePdfUrl: '/certificates/tata-forage-genai.pdf',
      skills: ['GenAI', 'Data Analytics', 'Risk Profiling'],
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: 'Sep 2026',
      credentialUrl: 'https://www.credly.com/badges/57f11e8e-5fc7-4bd2-9eb4-3d948f20ed47',
      certificatePdfUrl: '/certificates/ibm-ai-fundamentals.pdf',
      skills: ['AI Fundamentals', 'IBM'],
    },
    {
      title: 'Craft Precise Prompts for AI Models',
      issuer: 'IBM SkillsBuild',
      date: 'Sep 2026',
      credentialUrl: 'https://www.credly.com/go/4YGK4ezE',
      certificatePdfUrl: '/certificates/ibm-craft-prompts.pdf',
      skills: ['Prompt Engineering', 'AI Models'],
    },
    {
      title: 'Project Management Fundamentals',
      issuer: 'IBM SkillsBuild',
      date: 'Sep 2026',
      credentialUrl: 'https://www.credly.com/go/gk67vgbo',
      certificatePdfUrl: '/certificates/ibm-project-management.pdf',
      skills: ['Project Management'],
    },
    {
      title: 'Career Management Essentials',
      issuer: 'IBM SkillsBuild',
      date: 'Sep 2026',
      credentialUrl: 'https://www.credly.com/badges/0d064a3a-d704-496b-9125-00bd04968dc0',
      certificatePdfUrl: '/certificates/ibm-career-management.pdf',
      skills: ['Career Strategy', 'Professional Skills'],
    },
    {
      title: 'Introduction to IoT',
      issuer: 'Simplilearn SkillUp',
      date: 'Jun 2026',
      credentialUrl: 'https://simpli-web.app.link/e/SvXIOEiR78b',
      certificatePdfUrl: '/certificates/simplilearn-iot.pdf',
      skills: ['IoT', 'Fundamentals'],
    },
    {
      title: 'Make Your Everyday Productive with AI Tools',
      issuer: 'CodeNBuild Workshop',
      date: 'Mar 2026',
      certificatePdfUrl: '/certificates/codenbuild-ai-tools-workshop.pdf',
      skills: ['AI Productivity', 'Workflow Automation'],
    },
    {
      title: 'Generative AI for Beginners',
      issuer: 'Simplilearn SkillUp',
      date: 'Feb 2026',
      credentialUrl: 'https://simpli-web.app.link/e/Rhwt2jkR78b',
      certificatePdfUrl: '/certificates/simplilearn-genai.pdf',
      skills: ['Generative AI', 'Foundations'],
    },
  ] as CertificationItem[],

  journey: [
    {
      step: '01',
      period: 'Foundations',
      title: 'Core Programming & CS Fundamentals',
      subtitle: 'Java • Python • Data Structures & Algorithms',
      description:
        'Started Computer Engineering in Yavatmal, building strong foundations in problem solving, OOP, DBMS, and algorithmic thinking.',
    },
    {
      step: '02',
      period: 'Full-Stack & Data',
      title: 'Agritech & Retail Product Prototyping',
      subtitle: 'Smart Mandi • SantraScan • DukaanBrain',
      description:
        'Moved from standalone scripts to end-to-end apps serving farmers and kirana shopkeepers—combining Flask/FastAPI, Leaflet maps, OpenCV, and multilingual voice UX.',
    },
    {
      step: '03',
      period: 'Fintech & Precision',
      title: 'Algorithms in Production UI',
      subtitle: 'Evenly (Splitwise) • 27 Automated Vitest Cases',
      description:
        'Applied O(E + N log N) greedy bipartite debt simplification, integer paise accounting, i18next localization, and OpenAPI backend specs.',
    },
    {
      step: '04',
      period: 'Now & Next',
      title: 'Voice AI Systems & Technical Publishing',
      subtitle: 'SpeakSmart • Zenodo White Paper • Spring Boot',
      description:
        'Published an IEEE-style Technical White Paper on Zenodo while deepening Spring Boot, microservices, and production AI evaluation.',
      linkUrl: 'https://doi.org/10.5281/zenodo.25195138',
      linkLabel: 'Read Zenodo Paper',
    },
  ] as JourneyMilestone[],

  writeups: [
    {
      title: 'SpeakSmart: A Zero-Dependency, Privacy-First Voice Architecture for English Fluency',
      type: 'White Paper (DOI)',
      date: 'Dec 2026',
      summary:
        'Full IEEE-style technical paper covering single-stream acoustic metering, ≤16-word mock interview design, LCS grammar diffs, and SHA-256 profile isolation.',
      url: 'https://doi.org/10.5281/zenodo.25609116',
      actionLabel: 'Read on Zenodo',
    },
    {
      title: 'SantraScan: AI-Assisted Quality Screening and Digital Traceability for Orange Planting Material',
      type: 'White Paper (DOI)',
      date: 'Nov 2026',
      summary:
        'White Paper v1.0 (Team Build Bridge, Nagpur RISE Cohort) covering 3-angle OpenCV quality checks, HSV leaf screening, rule-based verdicts, trilingual advice, weather alerts, and SHA-256 QR plant passports.',
      url: 'https://zenodo.org/records/24650227',
      actionLabel: 'Read on Zenodo',
    },
    {
      title: 'Evenly (Splitwise): Precision INR Expense Splitting with Integer-Paise Accounting',
      type: 'White Paper (DOI)',
      date: 'Dec 2026',
      summary:
        'Covers integer-paise double-entry conservation (Σ Net = 0), O(E + N log N) greedy bipartite debt simplification, instant UPI QR settlement, and 27 Vitest cases.',
      url: 'https://doi.org/10.5281/zenodo.25608803',
      actionLabel: 'Read on Zenodo',
    },
    {
      title: 'Smart Mandi: Net-Profit Mandi Ranking & Market Atlas',
      type: 'White Paper (DOI)',
      date: 'Dec 2026',
      summary:
        'Covers Haversine freight economics, live AGMARKNET feeds, 85,590 historical records across 51 mandis, MSP deltas, and Leaflet.js choropleth drill-downs.',
      url: 'https://doi.org/10.5281/zenodo.25608889',
      actionLabel: 'Read on Zenodo',
    },
    {
      title: 'DukaanBrain: Voice-First Retail OS for Indian Kirana Shops',
      type: 'White Paper (DOI)',
      date: 'Dec 2026',
      summary:
        'Designing a 10-page retail OS around English, Hindi, and Marathi voice commands, printable GST billing, auto-deduct inventory, and udhaari khata tracking.',
      url: 'https://doi.org/10.5281/zenodo.25608983',
      actionLabel: 'Read on Zenodo',
    },
  ] as WriteupItem[],

  achievements: [
    {
      title: 'Bharatiya Antariksh Hackathon 2026',
      context: 'ISRO • Powered by Hack2skill (ID: 2026H2S06BAH-P12079)',
      outcome:
        'Participated and submitted space-tech innovation ideas as part of ISRO’s national innovation initiative.',
      year: '2026',
      badge: 'ISRO Hackathon',
      url: '/certificates/isro-bah-2026.pdf',
    },
    {
      title: 'Fund My Crazy: Build Night Edition',
      context: 'Google Student Ambassador Program 2026 • Aug 2026',
      outcome:
        'Reimagined an everyday piece of city life using Gemini and brought the concept to life visually with Nano Banana.',
      year: '2026',
      badge: 'Google Challenge',
      url: '/certificates/google-fund-my-crazy.pdf',
    },
    {
      title: 'Build Battle 2026 — All India Online Hackathon',
      context: 'CodeNBuild • 30-Hour Hackathon (ID: BB2026-0014)',
      outcome:
        'Completed a 30-hour all-India online hackathon applying rapid problem solving, innovation, and teamwork.',
      year: '2026',
      badge: '30-Hr Hackathon',
      url: '/certificates/codenbuild-build-battle-2026.pdf',
    },
    {
      title: 'Startup Carnival — Coordinator & Participant',
      context: 'E-Cell JCOET • E-Cell IIT Bombay NEC 2026 (ID: SC-C2026-6798203)',
      outcome:
        'Awarded Certificate of Appreciation for leadership and event coordination, alongside participating in Startup Carnival.',
      year: '2026',
      badge: 'Leadership',
      url: '/certificates/ecell-startup-carnival-coordinator.pdf',
    },
    {
      title: 'Prarambh 2.0 Hackathon',
      context: 'Engineering India, YCCE Nagpur • Team BuildBridge (03 Oct 2026)',
      outcome:
        'Actively competed in the Prarambh 2.0 Hackathon demonstrating teamwork, creativity, and rapid prototyping.',
      year: '2026',
      badge: 'Hackathon',
      url: '/certificates/ycce-prarambh-2.jpg',
    },
    {
      title: 'QuizOff 2026 — India’s Biggest AI Quiz',
      context: 'CampusCrew × Unstop • 19 Jul 2026',
      outcome:
        'Selected to compete among 5,25,000+ students from 48,500+ institutions across 35+ countries in India’s biggest AI quiz.',
      year: '2026',
      badge: 'National Quiz',
      url: '/certificates/unstop-quizoff-2026.jpg',
    },
    {
      title: 'AI Tools & ChatGPT Workshop',
      context: 'be10X • Verified Completion (12 Jul 2026)',
      outcome:
        'Completed hands-on training in AI-powered presentations, rapid data analysis, and AI-assisted coding & debugging.',
      year: '2026',
      badge: 'AI Workshop',
      url: '/certificates/be10x-ai-tools-workshop.jpg',
    },
    {
      title: 'TechBhasha HackFest 2.0',
      context: 'TechBhasha & Infynix Tech • 32-Hr Hackathon (ID: TB-HF2-108)',
      outcome:
        'Completed a 32-hour online hackathon applying creativity, innovation, teamwork, and real-world problem solving.',
      year: '2026',
      badge: '32-Hr Hackathon',
      url: '/certificates/techbhasha-hackfest-2.jpg',
    },
    {
      title: 'GCOEY Hack-Bite 2K26 1.0',
      context: 'Govt. College of Engineering, Yavatmal • CESA (23 Oct 2026)',
      outcome:
        'Participated in GCOEY Hack-Bite 2K26 1.0, demonstrating creativity, teamwork, and technical problem solving.',
      year: '2026',
      badge: 'Hackathon',
      url: '/certificates/additional-achievements.pdf#page=4',
    },
    {
      title: 'CodeForge’26 — One Day Hackathon',
      context: 'Babasaheb Naik College of Engineering, Pusad • IIC (8 Sep 2026)',
      outcome:
        'Earned Certificate of Achievement in innovation, technical skill, and teamwork at CodeForge’26.',
      year: '2026',
      badge: 'Hackathon',
      url: '/certificates/additional-achievements.pdf#page=3',
    },
    {
      title: 'PitchFest 2025',
      context: 'Entrepreneurship Cell, PRMIT&R (19–20 Aug 2025)',
      outcome:
        'Participated in PitchFest 2025, showcasing entrepreneurial spirit and innovative thinking.',
      year: '2025',
      badge: 'Startup Pitch',
      url: '/certificates/additional-achievements.pdf#page=1',
    },
    {
      title: 'Tech-Fusion 2K25 — Circuit Design',
      context: 'National Level Technical Fest • GCOEY ETSA (23–24 Apr 2025)',
      outcome:
        'Competed in Circuit Design at the National Level Technical Fest organized by Electronics & Telecom Engg.',
      year: '2025',
      badge: 'National Fest',
      url: '/certificates/additional-achievements.pdf#page=6',
    },
    {
      title: 'Tech-Fusion 2K25 — Project Presentation',
      context: 'National Level Technical Fest • LiFi Technology (23–24 Apr 2025)',
      outcome:
        'Presented a technical project on LiFi Technology at GCOEY’s National Level Technical Fest.',
      year: '2025',
      badge: 'Presentation',
      url: '/certificates/additional-achievements.pdf#page=7',
    },
    {
      title: 'CampusCrew Certificate of Excellence',
      context: 'CampusCrew Ambassador Program • Top Performer (Dec 2026)',
      outcome:
        'Recognized among top quiz performers and received an exclusive priority invite to join the CampusCrew Ambassador Program.',
      year: '2026',
      badge: 'Excellence',
      url: '/certificates/campuscrew-excellence-2026.pdf',
    },
    {
      title: 'AWS Student Community Day Yavatmal',
      context: 'AWS Student Builder Group Yavatmal • 18 Oct 2026',
      outcome:
        'Attended AWS Student Community Day Yavatmal, engaging with cloud builders and student developers.',
      year: '2026',
      badge: 'AWS Event',
      url: '/certificates/aws-community-day-yavatmal.pdf',
    },
    {
      title: 'CodePuneThinkers — Hack With Pune',
      context: 'HackWithPune × Unstop • Team BuildBridge',
      outcome:
        'Participated in the CodePuneThinkers Hackathon representing JCET Yavatmal with Team BuildBridge.',
      year: '2026',
      badge: 'Hackathon',
      url: '/certificates/hack-with-pune-2026.pdf',
    },
    {
      title: 'Hack in Hills ’26',
      context: 'Powered by TinyFish • Team BuildBridge',
      outcome:
        'Competed in Hack in Hills ’26 with Team BuildBridge, building and shipping innovative technical solutions.',
      year: '2026',
      badge: 'Hackathon',
      url: '/certificates/hack-in-hills-2026.pdf',
    },
  ] as AchievementItem[],

  education: [
    {
      degree: 'B.Tech in Computer Engineering (3rd Year)',
      institution: 'Jagadambha College of Engineering & Technology, Yavatmal (Autonomous)',
      location: 'Affiliated to Sant Gadge Baba Amravati University (SGBAU) • Maharashtra, India',
      period: '2024 – 2028',
      highlights: [
        'Cumulative GPA (Sem 1–4): 7.92 / 10 (84 Credits Earned • 665.25 Grade Points • All Passed)',
        'Key Coursework: Data Structures, OOP, Operating Systems, Theory of Computation, Java Coding Workshop, Microcontrollers',
      ],
    },
  ] as EducationItem[],

  testimonials: [] as TestimonialItem[], // Upgrade: add real teammate/mentor quotes here when ready
};
