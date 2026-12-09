export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  category: string;
  technologies: string[];
  description: string;
  highlights: string[];
  githubUrl: string;
  liveUrl?: string;
  screenshotUrl: string;
  visualTheme: 'falousa' | 'workshop' | 'infoclub';
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  group?: string;
  period: string;
  details: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  status: string;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface PortfolioData {
  home: {
    name: string;
    title: string;
    headline: string;
    intro: string;
    location: string;
    availability: string;
    photoUrl: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
    languages: { name: string; level: string }[];
    focusAreas: string[];
  };
  skills: {
    technical: string[];
    soft: string[];
    interests: string[];
  };
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  leadership: LeadershipItem[];
  cv: {
    title: string;
    subtitle: string;
    fileUrl: string;
    fileName: string;
    lastUpdated: string;
    summaryPoints: string[];
  };
  contact: {
    heading: string;
    subheading: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
  };
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  home: {
    name: 'Siwar Ghammem',
    title: 'Business Computing Student | Aspiring IT Professional',
    headline: 'Building ideas into digital experiences.',
    intro:
      'Second-year Business Computing student (Group G3) at ESSECT, Tunisia. I combine programming fundamentals, web development, and structured project coordination to transform ideas into clean, user-centered digital products.',
    location: 'Gammarth, Tunisia',
    availability: 'Open to IT internships & collaborative tech projects',
    photoUrl: `${((typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/') || '/').replace(/\/?$/, '/')}assets/aistudio/WhatsApp_Image_2026-12-09_at_19.31.17_6f646b14.jpeg`,
  },
  about: {
    heading: 'Bridging business strategy with thoughtful software execution.',
    paragraphs: [
      'I am an ambitious, creative, and motivated student passionate about technology, programming, and digital innovation. Studying Business Computing at ESSECT allows me to connect technical implementation with business analysis, information systems, and management.',
      'My goal is to grow into an IT Project Manager and software-minded professional—combining hands-on coding in web technologies, C, Java, and SQL with strong communication, adaptability, and teamwork cultivated through university clubs and international scouting.',
    ],
    languages: [
      { name: 'French', level: 'Intermediate' },
      { name: 'English', level: 'Intermediate' },
      { name: 'Turkish', level: 'Good proficiency' },
    ],
    focusAreas: ['IT Project Management', 'Web Engineering', 'Information Systems'],
  },
  skills: {
    technical: [
      'HTML',
      'CSS',
      'JavaScript',
      'C',
      'Java',
      'SQL',
      'Git',
      'GitHub',
      'UML',
      'Canva',
      'Excel',
      'PowerPoint',
    ],
    soft: ['Communication', 'Teamwork', 'Adaptability', 'Creativity', 'Problem Solving'],
    interests: [
      'Web Development',
      'Data Analytics',
      'Business Analysis',
      'Cybersecurity',
      'Information Systems',
    ],
  },
  projects: [
    {
      id: 'falousa-food',
      title: 'Falousa Food',
      year: '2026',
      category: 'Web Application',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      description:
        'A responsive restaurant web experience built with semantic HTML, modern CSS styling, and interactive JavaScript—featuring a dynamic menu showcase and an integrated customer chatbot.',
      highlights: [
        'Interactive dish filtering and responsive menu presentation',
        'Built-in JavaScript chatbot for instant customer inquiries',
        'Clean dark-and-warm culinary UI layout across mobile and desktop',
      ],
      githubUrl: 'https://github.com/your-username/falousa-food',
      screenshotUrl: '',
      visualTheme: 'falousa',
    },
    {
      id: 'workshop-management',
      title: 'Workshop Management System',
      year: '2025 – 2026',
      category: 'Systems Programming',
      technologies: ['C'],
      description:
        'A structured console-based workshop management application written in C using VS Code, engineered for managing workshop records, inventory tracking, and operational workflows.',
      highlights: [
        'Modular C architecture with structured records and file handling',
        'Fast command-line menu navigation for adding, searching, and updating entries',
        'Memory-safe data validation and clean output formatting',
      ],
      githubUrl: 'https://github.com/your-username/workshop-management-c',
      screenshotUrl: '',
      visualTheme: 'workshop',
    },
    {
      id: 'essect-info-club',
      title: 'ESSECT Info Club Website',
      year: '2026',
      category: 'Club Platform',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      description:
        'A modern web portal designed for the ESSECT Info Club to present student tech events, workshops, announcements, and membership onboarding with smooth client-side interactivity.',
      highlights: [
        'Event timeline, club mission overview, and interactive navigation',
        'Custom responsive CSS grid system for activities and workshops',
        'Vanilla JavaScript DOM interactions and form validation',
      ],
      githubUrl: 'https://github.com/your-username/essect-info-club',
      screenshotUrl: '',
      visualTheme: 'infoclub',
    },
  ],
  education: [
    {
      id: 'essect-bc',
      degree: 'Second Year Business Computing (Group G3)',
      institution:
        'ESSECT — École Supérieure des Sciences Économiques et Commerciales de Tunis',
      group: 'Group G3',
      period: '2026 – Present',
      details:
        'Core coursework spanning Management, Digital Economy, Accounting, Computer Architecture, Algorithms, Databases, and Artificial Intelligence.',
    },
    {
      id: 'bac-eco',
      degree: 'Baccalauréat in Economics',
      institution: 'Tunisia',
      period: '2025',
      details:
        'Strong foundation in economics, analytical reasoning, and quantitative methods.',
    },
  ],
  certifications: [
    {
      id: 'hedera-hbf-infolab',
      title: 'Hedera Business Foundation Certificate of Completion',
      issuer: 'Infolab · The Hashgraph Association',
      date: 'November 2026',
      status: 'Completed',
    },
    {
      id: 'hedera-hcda',
      title: 'Hedera Certified Developer Associate (HCDA)',
      issuer: 'The Hashgraph Association',
      date: 'November 2026',
      status: 'Completed',
    },
    {
      id: 'hedera-hcf',
      title: 'Hedera Certified Foundation (HCF)',
      issuer: 'The Hashgraph Association',
      date: 'November 2026',
      status: 'Completed',
    },
    {
      id: 'pix-cert',
      title: 'Pix Digital Competencies Certification',
      issuer: 'Pix',
      date: '2025 – 2026',
      status: 'Completed',
    },
    {
      id: 'mta-cert',
      title: 'Microsoft Technology Associate (MTA)',
      issuer: 'Microsoft',
      date: '2026',
      status: 'In Progress',
    },
  ],
  leadership: [
    {
      id: 'enactus-essect',
      organization: 'Enactus ESSECT',
      role: 'Member — External Relations Department',
      period: 'Active Member',
      description:
        'Collaborating within the External Relations team and contributing to the organization of key initiatives including the SME event and the club anniversary celebration.',
    },
    {
      id: 'scouts-tunisiens',
      organization: 'Tunisian Scouts',
      role: 'Member since 2019',
      period: '2019 – Present',
      description:
        'Long-standing civic engagement developing leadership, resilience, teamwork, and responsibility through community service and outdoor expeditions.',
    },
    {
      id: 'jamboree-2024',
      organization: 'Jamboree 2024',
      role: 'International Team Participant',
      period: '2024',
      description:
        'Participated in a cross-border collaborative team bringing together youth delegates from Tunisia, Algeria, and Morocco.',
    },
  ],
  cv: {
    title: 'Curriculum Vitae',
    subtitle:
      'Review my academic background, technical stack, certifications, and associative leadership in one structured document.',
    fileUrl: `${((typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env.BASE_URL : '/') || '/').replace(/\/?$/, '/')}assets/aistudio/CV_Siwar_Ghammem__4__6da4f1da.pdf`,
    fileName: 'CV_Siwar_Ghammem.pdf',
    lastUpdated: '2026',
    summaryPoints: [
      '2nd Year Business Computing student (Group G3) at ESSECT Tunis',
      'Web development (HTML, CSS, JavaScript), C, Java, SQL & UML',
      'Hedera Business Foundation (Infolab), HCDA, HCF & Pix certified',
      'Enactus ESSECT External Relations & Scouts member since 2019',
    ],
  },
  contact: {
    heading: "Let's build something meaningful together.",
    subheading:
      'Whether you would like to collaborate on a web project, discuss an internship opportunity, or connect about Business Computing and IT initiatives, feel free to reach out.',
    email: 'siwarghammem8@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/siwar-ghammem-270a32450',
    githubUrl: 'https://github.com/siwarghammem',
  },
};

const STORAGE_KEY = 'siwar_portfolio_data_v1';

export function loadPortfolioData(): PortfolioData {
  if (typeof window === 'undefined') return DEFAULT_PORTFOLIO_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    return {
      ...DEFAULT_PORTFOLIO_DATA,
      ...parsed,
      home: {
        ...DEFAULT_PORTFOLIO_DATA.home,
        ...parsed.home,
        photoUrl:
          parsed.home?.photoUrl && parsed.home.photoUrl.startsWith('data:')
            ? parsed.home.photoUrl
            : DEFAULT_PORTFOLIO_DATA.home.photoUrl,
      },
      about: {
        ...DEFAULT_PORTFOLIO_DATA.about,
        ...parsed.about,
        paragraphs: Array.isArray(parsed.about?.paragraphs)
          ? parsed.about.paragraphs
          : DEFAULT_PORTFOLIO_DATA.about.paragraphs,
        languages: Array.isArray(parsed.about?.languages)
          ? parsed.about.languages
          : DEFAULT_PORTFOLIO_DATA.about.languages,
        focusAreas: Array.isArray(parsed.about?.focusAreas)
          ? parsed.about.focusAreas
          : DEFAULT_PORTFOLIO_DATA.about.focusAreas,
      },
      skills: {
        technical: Array.isArray(parsed.skills?.technical)
          ? parsed.skills.technical
          : DEFAULT_PORTFOLIO_DATA.skills.technical,
        soft: Array.isArray(parsed.skills?.soft)
          ? parsed.skills.soft
          : DEFAULT_PORTFOLIO_DATA.skills.soft,
        interests: Array.isArray(parsed.skills?.interests)
          ? parsed.skills.interests
          : DEFAULT_PORTFOLIO_DATA.skills.interests,
      },
      cv: {
        ...DEFAULT_PORTFOLIO_DATA.cv,
        ...parsed.cv,
        summaryPoints: Array.isArray(parsed.cv?.summaryPoints)
          ? parsed.cv.summaryPoints
          : DEFAULT_PORTFOLIO_DATA.cv.summaryPoints,
        fileUrl:
          parsed.cv?.fileUrl && parsed.cv.fileUrl.startsWith('data:')
            ? parsed.cv.fileUrl
            : DEFAULT_PORTFOLIO_DATA.cv.fileUrl,
      },
      contact: { ...DEFAULT_PORTFOLIO_DATA.contact, ...parsed.contact },
      projects: Array.isArray(parsed.projects)
        ? parsed.projects
        : DEFAULT_PORTFOLIO_DATA.projects,
      education: Array.isArray(parsed.education)
        ? parsed.education
        : DEFAULT_PORTFOLIO_DATA.education,
      certifications: Array.isArray(parsed.certifications)
        ? parsed.certifications
        : DEFAULT_PORTFOLIO_DATA.certifications,
      leadership: Array.isArray(parsed.leadership)
        ? parsed.leadership
        : DEFAULT_PORTFOLIO_DATA.leadership,
    };
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

export function savePortfolioData(data: PortfolioData): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetPortfolioData(): PortfolioData {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_PORTFOLIO_DATA;
}
