// Centralized sample data — replace these details with your own information.

export const personalInfo = {
  name: 'Alex Mercer',
  brandLogo: 'AM.',
  role: 'Full-Stack Web Developer',
  tagline: 'Building fast, accessible, and responsive web applications.',
  shortBio:
    'I am a passionate full-stack developer specializing in React.js, modern JavaScript, and scalable Node.js & MongoDB architectures. I turn complex ideas into clean, user-friendly digital products.',
  availability: 'Available for Full-Time & Freelance Roles',
  email: 'alex.mercer.dev@example.com',
  phone: '+1 (555) 234-5678',
  location: 'San Francisco, CA (Remote Friendly)',
  profileImage: '/images/profile.svg',
  resumeFileName: 'Alex_Mercer_Resume.txt',
  socials: {
    github: 'https://github.com/example-alexmercer',
    linkedin: 'https://linkedin.com/in/example-alexmercer',
    twitter: 'https://x.com/example_alexmercer',
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const aboutDetails = {
  intro: [
    "Hello! I'm Alex Mercer, a dedicated web developer with a strong foundation in frontend engineering and a growing focus on full-stack JavaScript development.",
    'I enjoy crafting pixel-accurate interfaces with React and CSS3 while designing clean, maintainable component architectures ready to connect with RESTful APIs and databases.',
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'State University of Technology',
      period: '2021 – 2025',
      details: 'Focused on Web Engineering, Data Structures, and Database Systems.',
    },
    {
      degree: 'Full-Stack Web Development Certification',
      institution: 'Modern Web Academy',
      period: '2025',
      details: 'Built responsive MERN stack applications with REST APIs and authentication.',
    },
  ],
  careerObjective:
    'To join a collaborative engineering team as a Full-Stack Developer where I can contribute to impactful user-facing products, write clean reusable code, and continuously grow across frontend and backend systems.',
  highlights: [
    { value: '10+', label: 'Projects Built' },
    { value: '6+', label: 'Core Technologies' },
    { value: '100%', label: 'Responsive Design' },
  ],
};

export const skillsList = [
  {
    name: 'HTML5',
    level: 95,
    category: 'Frontend',
    description: 'Semantic markup, accessibility (ARIA), and SEO-friendly structure.',
  },
  {
    name: 'CSS3',
    level: 90,
    category: 'Frontend',
    description: 'Flexbox, CSS Grid, custom properties, animations, and responsive design.',
  },
  {
    name: 'JavaScript',
    level: 88,
    category: 'Language',
    description: 'ES6+, async/await, DOM manipulation, and modular clean code.',
  },
  {
    name: 'React',
    level: 86,
    category: 'Frontend',
    description: 'Reusable components, Hooks, state management, and Vite bundling.',
  },
  {
    name: 'Node.js',
    level: 78,
    category: 'Backend',
    description: 'RESTful APIs, Express.js routing, middleware, and server-side logic.',
  },
  {
    name: 'MongoDB',
    level: 75,
    category: 'Database',
    description: 'Schema design, CRUD operations, Mongoose modeling, and indexing.',
  },
];

export const projectsList = [
  {
    id: 1,
    title: 'ShopPulse E-Commerce Platform',
    description:
      'A modern responsive storefront and analytics dashboard featuring dynamic product filtering, cart state management, and checkout UI.',
    image: '/images/project-ecommerce.jpg',
    technologies: ['React', 'CSS3', 'JavaScript', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/example-alexmercer/shoppulse',
    liveUrl: 'https://shoppulse-demo.example.com',
  },
  {
    id: 2,
    title: 'TaskFlow Kanban Workspace',
    description:
      'A productivity board for agile teams with categorized task columns, priority badges, search filtering, and clean keyboard-friendly controls.',
    image: '/images/project-taskflow.jpg',
    technologies: ['React', 'Vite', 'HTML5', 'CSS3', 'JavaScript'],
    githubUrl: 'https://github.com/example-alexmercer/taskflow',
    liveUrl: 'https://taskflow-demo.example.com',
  },
  {
    id: 3,
    title: 'SkyCast Weather Analytics',
    description:
      'A real-time climate and forecast dashboard displaying multi-day predictions, hourly temperature trends, and location-based weather alerts.',
    image: '/images/project-weather.jpg',
    technologies: ['JavaScript', 'React', 'CSS3', 'REST API'],
    githubUrl: 'https://github.com/example-alexmercer/skycast',
    liveUrl: 'https://skycast-demo.example.com',
  },
];
