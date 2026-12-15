export type Project = {
  name: string;
  category: string;
  details: string;
  summary: string;
  image: string;
  href: string;
};

function image(id: string) {
  return 'https://images.unsplash.com/' + id + '?q=80&w=1000&auto=format&fit=crop';
}

export const profile = {
  name: 'Dev Maradiya',
  mark: 'D.',
  degree: 'B.Tech in Information and Communication Technology',
  minor: 'Computational Science',
  role: 'ICT student with a minor in Computational Science',
  email: 'devmaradiya812@gmail.com',
};

export const resumeHref = import.meta.env.BASE_URL + 'resume/';

export const expertise = [
  'C++, Python, SQL, and JavaScript',
  'Apache Hadoop, Spark, Spark SQL, DynamoDB, and RocksDB',
  'LangChain, LangGraph, and LLM integration',
  'FastAPI, REST APIs, and Manifest V3 extensions',
  'pytest, Apache JMeter, Git, and Linux',
];

export const resumeSkills = [
  ['Languages', 'C++, Python, SQL, JavaScript'],
  ['Testing and developer tools', 'pytest, Apache JMeter, Git, GitHub, VS Code, Linux shell'],
  ['Big data and storage', 'Apache Hadoop, Apache Spark, Spark SQL, DynamoDB, RocksDB'],
  ['AI and LLMs', 'LangChain, LangGraph, prompt engineering, LLM integration, tool calling, structured outputs'],
  ['Web technologies', 'Chrome extension development, Manifest V3, REST APIs, FastAPI'],
  ['Soft skills', 'Team collaboration, leadership, problem solving, communication, time management'],
  ['Coursework', 'Data Structures and Algorithms, Big Data, Database Management Systems, Computer Networks, Software Engineering, Numerical and Computational Methods'],
  ['Interests', 'System design, AI and machine learning, big data, computational methods'],
];

export const education = [
  { name: 'Dhirubhai Ambani University', detail: profile.degree, period: '2024–Present', location: 'Gandhinagar, Gujarat', result: 'CPI: 7.97' },
];

export const schoolHistory = [
  { name: 'Utkarsh School of Excellence', detail: 'Class 12 (GHSEB) · 94.46%', period: '2023–2024', location: 'Rajkot, Gujarat' },
  { name: 'PVM International School', detail: 'Class 10 (GSEB) · 90.83%', period: '2021–2022', location: 'Keshod, Gujarat' },
];

export const experience = [
  {
    name: 'Make A Difference',
    detail: 'Academic Support Volunteer',
    period: 'Aug 2025–Present',
    location: 'Gandhinagar, Gujarat',
    highlights: [
      'Tutoring 7–8 students in mathematics for two hours each week to build confidence and prepare them for assessments.',
      'Working with 6–7 volunteers to plan weekly lessons, track student progress, and organize workshops.',
    ],
  },
  {
    name: 'Pratibha Foundation',
    detail: 'Social Work Intern',
    period: 'Dec 2025–Jan 2026',
    location: 'Vadodara, Gujarat',
    highlights: [
      'Contacted schools, colleges, and art academies to promote a fundraising drawing competition and logged outreach contacts.',
    ],
  },
];

export const projects: Project[] = [
  {
    name: 'AI Requirement Analyzer',
    category: 'Applied AI',
    details: 'Python / FastAPI / Ollama / JavaScript / Chrome Extension',
    summary: 'Built a Chrome extension that transcribes Zoom conversations live and uses Llama 3.2 through a local FastAPI and Ollama backend to flag ambiguous or incomplete requirements, suggest clarifying questions, and refine requirements. Added requirement evaluation and plain-text export.',
    image: image('photo-1588196749597-9ff075ee6b5b'),
    href: 'https://github.com/maradiyadev/AI-Requirement-Analyzer',
  },
  {
    name: 'Mad-Eye Moody Lens',
    category: 'Applied AI',
    details: 'Audio Deepfake Detection & Chrome Extension / Python / PyTorch / Wav2Vec2 / FastAPI / JavaScript',
    summary: 'Built a Wav2Vec2 audio preprocessing and inference pipeline to distinguish authentic speech from AI-generated audio. Developed a Manifest V3 Chrome extension and worked with the team to connect both modules to the multimodal detection platform.',
    image: image('photo-1598488035139-bdbb2231ce04'),
    href: 'https://github.com/Tanish-30-08-2006/Mad-Eye-Moody-Lens',
  },
  {
    name: 'Mobile Network Operator Database',
    category: 'Databases',
    details: 'PostgreSQL / ER Modeling / Database Design',
    summary: 'Designed a normalized telecom database covering subscribers, plans, SIM cards, infrastructure, billing, and support. Wrote SQL to analyze subscriber trends, network usage, revenue, unresolved complaints, and churn.',
    image: image('photo-1605810230434-7631ac76ec81'),
    href: 'https://github.com/maradiyadev/Mobile-Network-Operator-System',
  },
  {
    name: 'Bill and Splitwise Management System',
    category: 'Systems',
    details: 'C / POSIX Threads / File I/O',
    summary: 'Built a multithreaded expense tracker with authentication, equal and custom splits, and balance tracking. Used background threads and POSIX signals for due-date reminders, with file-based storage.',
    image: image('photo-1460925895917-afdab827c52f'),
    href: 'https://github.com/maradiyadev/Bill-and-Splitwise-Management-System',
  },
];

export const socials = [
  { name: 'GitHub', href: 'https://github.com/maradiyadev' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/dev-maradiya-a9a82a387' },
];
