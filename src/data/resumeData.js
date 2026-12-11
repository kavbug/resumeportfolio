const BASE_URL = import.meta.env?.BASE_URL ?? '/';

export const PERSONAL_INFO = {
  name: 'Kaveri B',
  brand: 'KAVERI B.',
  initials: 'KB',
  role: 'B.Tech Computer Science and Business Systems Student',
  college: 'Thiagarajar College of Engineering',
  location: 'Kovilpatti, Tamil Nadu, India',
  email: 'kaverib@student.tce.edu',
  phone: '9994189032',
  phoneHref: 'tel:+919994189032',
  github: 'https://github.com/kavbug',
  linkedin: 'https://www.linkedin.com/in/kaveri-b-48b458350/',
  cgpa: '8.76',
  graduationYear: '2028',
  resumeFile: `${BASE_URL}Kaveri_B_Resume.pdf`,
  resumeFileName: 'Kaveri_B_Resume.pdf',
};

export const HERO_ROLES = [
  'AI/ML Enthusiast',
  'Full-Stack Developer',
  'Computer Science Student',
  'Generative AI Explorer',
];

export const HERO_CONTENT = {
  heading: "Hi, I'm Kaveri B",
  description:
    "I'm a Computer Science and Business Systems student passionate about building intelligent applications, exploring AI technologies, and developing meaningful digital experiences.",
  floatingTags: ['Python & TensorFlow', 'FastAPI & REST', 'Gemini API', 'Full-Stack Web'],
};

export const ABOUT_CONTENT = {
  heading: 'About Me',
  paragraphs: [
    "I'm currently pursuing B.Tech in Computer Science and Business Systems at Thiagarajar College of Engineering, with a CGPA of 8.76. I enjoy solving problems, exploring emerging technologies, and building practical applications using AI and full-stack development.",
    'My interests include Artificial Intelligence, Machine Learning, Database Systems, Generative AI, and Software Engineering.',
    'I believe in continuous learning, teamwork, and turning innovative ideas into real-world solutions.',
  ],
  stats: [
    { value: '8.76', label: 'CGPA', sublabel: 'B.Tech CSBS' },
    { value: '3', label: 'Featured Projects', sublabel: 'AI, Web & Full-Stack' },
    { value: '2028', label: 'Graduation', sublabel: 'TCE Madurai' },
    { value: 'Full Stack Development', label: 'Internship', sublabel: 'Bluon Tech' },
  ],
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    accent: 'from-violet-500 to-indigo-500',
    description: 'Core languages for algorithmic problem solving, systems programming, and AI engineering.',
    skills: ['C', 'C++', 'Java', 'Python'],
  },
  {
    id: 'web',
    title: 'Web Development',
    icon: 'Globe',
    accent: 'from-blue-500 to-cyan-400',
    description: 'Modern responsive interfaces with clean semantics, utility-first styling, and interactivity.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS'],
  },
  {
    id: 'aiml',
    title: 'AI / ML',
    icon: 'BrainCircuit',
    accent: 'from-fuchsia-500 to-purple-500',
    description: 'Deep learning architectures, computer vision pipelines, and generative AI modeling.',
    skills: ['TensorFlow', 'OpenCV', 'CNN', 'Generative AI', 'GAN'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    accent: 'from-cyan-500 to-teal-400',
    description: 'Relational data modeling, structured querying, and database management systems.',
    skills: ['SQL', 'DBMS', 'MySQL'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    icon: 'Server',
    accent: 'from-indigo-500 to-blue-500',
    description: 'High-performance API services and LLM integrations powering real-time applications.',
    skills: ['FastAPI', 'REST APIs', 'Gemini API'],
  },
  {
    id: 'tools',
    title: 'Tools',
    icon: 'Wrench',
    accent: 'from-purple-500 to-cyan-500',
    description: 'Version control, collaborative software workflows, and cloud GPU experimentation.',
    skills: ['Git', 'GitHub', 'Google Colab'],
  },
];

export const PROJECTS = [
  {
    id: 'solar-panel-detection',
    title: 'AI-Based Solar Panel Cleaning Detection',
    category: 'Hackathon Project',
    description:
      'Developed an AI-powered multi-class image classification system to detect solar panel conditions across six classes, supporting automated cleaning and maintenance decisions.',
    highlights: [
      'Trained and compared four CNN architectures.',
      'Used ResNet50, EfficientNetB0, DenseNet121, and MobileNetV2.',
      'Dataset of 885 Kaggle images resized to 224×224.',
      'ResNet50 achieved the best accuracy of 85%.',
      'MobileNetV2 offered a lightweight 14 MB model with approximately 18 ms inference time.',
    ],
    metrics: [
      { label: 'Best Accuracy', value: '85% (ResNet50)' },
      { label: 'Lightweight Size', value: '14 MB (MobileNetV2)' },
      { label: 'Inference Speed', value: '~18 ms' },
      { label: 'Dataset', value: '885 Images · 6 Classes' },
    ],
    tags: ['Python', 'TensorFlow', 'CNN', 'ResNet50', 'EfficientNetB0', 'DenseNet121', 'MobileNetV2', 'Google Colab'],
    accent: 'from-violet-500/20 via-blue-500/10 to-cyan-500/20',
  },
  {
    id: 'be-a-designer',
    title: 'BE A DESIGNER – Custom Fashion Design Platform',
    category: 'Team Project',
    description:
      'Developed a responsive platform connecting users with tailors for custom dress design, order management, and communication.',
    highlights: [
      'Create and view fashion designs.',
      'Manage customer orders.',
      'Enable user-tailor interactions.',
      'Responsive and intuitive interface.',
    ],
    metrics: [
      { label: 'Collaboration', value: 'Team Project' },
      { label: 'Core Workflow', value: 'Design & Order Tracking' },
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'Full-Stack'],
    accent: 'from-blue-500/20 via-indigo-500/10 to-purple-500/20',
  },
  {
    id: 'startup-idea-validator',
    title: 'Startup Idea Validator',
    category: 'Independent Project',
    description:
      'Developed an AI-powered platform to evaluate startup ideas based on innovation, feasibility, market demand, and scalability.',
    highlights: [
      'Integrated LLMs through Gemini API.',
      'Generates structured feedback.',
      'Identifies weaknesses and suggests improvements.',
      'Built using FastAPI backend and real-time AI-driven analysis.',
    ],
    metrics: [
      { label: 'Evaluation Axes', value: '4 Core Dimensions' },
      { label: 'AI Engine', value: 'Gemini API' },
      { label: 'Backend', value: 'FastAPI' },
    ],
    tags: ['Python', 'FastAPI', 'Gemini API', 'Generative AI', 'REST APIs'],
    accent: 'from-cyan-500/20 via-violet-500/10 to-blue-500/20',
  },
];

export const EXPERIENCE = [
  {
    company: 'Bluon Tech',
    position: 'Full Stack Development Intern',
    duration: 'May 2026 – June 2026',
    location: 'Kovilpatti',
    responsibilities: [
      'Developed responsive web interfaces using HTML, CSS, and JavaScript.',
      'Assisted with backend functionality, database integration, and REST APIs.',
      'Debugged and tested application features to improve functionality and user experience.',
    ],
    tags: ['HTML', 'CSS', 'JavaScript', 'REST APIs', 'Database Integration'],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Responsive Web Design',
    issuer: 'freeCodeCamp',
    category: 'Frontend',
  },
  {
    title: 'Back End Development & APIs',
    issuer: 'freeCodeCamp',
    category: 'Backend',
  },
  {
    title: 'Gen AI & Python',
    issuer: 'Guvi',
    category: 'Generative AI',
  },
  {
    title: 'Introduction to Large Language Models',
    issuer: 'Google Cloud',
    category: 'AI / LLM',
  },
  {
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    category: 'APIs',
  },
];

export const LEADERSHIP = [
  {
    role: 'Handball Team Player',
    description: 'Represented the institution, developing teamwork, discipline, and decision-making.',
    icon: 'Trophy',
  },
  {
    role: 'Dramatics Club Member',
    description: 'Participated in theatrical activities and performances, developing communication and confidence.',
    icon: 'Theater',
  },
  {
    role: 'Project Team Lead',
    description: 'Coordinated team tasks, timelines, and project presentations for academic projects.',
    icon: 'Users',
  },
];

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];
