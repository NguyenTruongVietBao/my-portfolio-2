import type { PortfolioData } from '@/types/portfolio';

export const portfolioData: PortfolioData = {
  profile: {
    name: 'Nguyen Truong Viet Bao',
    firstName: 'Bao',
    lastName: 'Nguyen',
    role: 'Fullstack Developer',
    tagline: 'I build scalable applications for the web.',
    description:
      'Fullstack Developer with hands-on experience building scalable MERN Stack applications focused on performance optimization and user experience. Seeking to contribute to product-driven teams and grow into a high-impact engineer.',
    location: 'Ho Chi Minh City, Vietnam',
    availableForWork: true,
    email: 'nguyentvbao.dev@gmail.com',
    resumeUrl: '/data/nt-vbao_fullstack_resume.pdf',
    social: [
      {
        label: 'GitHub',
        url: 'https://github.com/ntvbao',
        icon: 'github',
      },
      {
        label: 'LinkedIn',
        url: 'https://linkedin.com/in/ntvbao',
        icon: 'linkedin',
      },
      {
        label: 'Email',
        url: 'mailto:nguyentvbao.dev@gmail.com',
        icon: 'email',
      },
    ],
  },

  projects: [
    {
      id: 'project-01',
      title: 'Urban Lens — Mobile App',
      description:
        'A social travel mobile application with cross-platform support, enabling users to share locations and plan personalized journeys.',
      longDescription:
        'Developed a social travel mobile application with 60+ screens. Integrated Google Maps SDK for real-time location tracking, check-in logic, push notifications, and deep linking via FCM, reducing trip planning time by 40%. Built gamification features like missions and vouchers workflows.',
      tech: [
        { name: 'React Native' },
        { name: 'TypeScript' },
        { name: 'Google Maps SDK' },
        { name: 'Zustand' },
        { name: 'TanStack Query' },
        { name: 'FCM' },
      ],
      featured: true,
      year: 2025,
    },
    {
      id: 'project-02',
      title: 'Prilab — Marketplace',
      description:
        'A full-stack learning marketplace with personalized learning paths based on user interests.',
      longDescription:
        'Designed and implemented 70+ RESTful APIs covering authentication, and integrated real-time messaging between buyers and sellers, supporting 1-on-1 and group chat rooms via Socket.io. Deployed the containerized system using Docker on DigitalOcean.',
      tech: [
        { name: 'ReactJS' },
        { name: 'ExpressJS' },
        { name: 'Socket.io' },
        { name: 'Docker' },
        { name: 'DigitalOcean' },
        { name: 'PayOS' },
        { name: 'Cloudinary' },
      ],
      featured: true,
      year: 2025,
    },
    {
      id: 'project-03',
      title: 'Mathcha Edu — Learning Platform',
      description:
        'A Mathematics Learning Platform for elementary students with multi-role authentication.',
      longDescription:
        'Developed a Mathematics Learning Platform for elementary students with multi-role authentication. Implemented Quiz-Gated learning flow requiring students to pass assessments before unlocking subsequent chapters, increasing learning and retention efficiency by 30%. Integrated VNPay payment gateway with full transaction state handling and Redux for global state.',
      tech: [
        { name: 'ReactJS' },
        { name: 'Redux Toolkit' },
        { name: 'Firebase' },
        { name: 'Chart.js' },
        { name: 'VNPay' },
        { name: 'EmailJS' },
        { name: 'DigitalOcean' },
      ],
      featured: true,
      year: 2024,
    },
  ],

  experience: [
    {
      id: 'exp-01',
      company: 'Tiximax',
      role: 'Fullstack Developer',
      duration: '9 mos',
      startDate: 'Jul 2025',
      endDate: 'Mar 2026',
      description:
        'Contributing to the development of a multi-tenant SaaS timekeeping system with complex shift scheduling and overtime logic.',
      highlights: [
        'Reduced manual processing by 30% across multiple clients through automated scheduling logic',
        'Built a RAG-based AI assistant using AWS Bedrock and Qdrant vector database',
        'Reduced average customer response time from 2 minutes to under 30 seconds',
        'Collaborated on UI/UX product design using Figma for a used-car marketplace platform',
      ],
      tech: ['NextJS', 'TypeScript', 'Python', 'Ant Design', 'AWS Bedrock', 'TanStack Query'],
      type: 'full-time',
    },
    {
      id: 'exp-02',
      company: 'CEH',
      role: 'Frontend Developer Intern',
      duration: '4 mos',
      startDate: 'Oct 2024',
      endDate: 'Jan 2025',
      description:
        'Implemented master data for a marine equipment management system and maintained UI design workflows.',
      highlights: [
        'Implemented master data modules reducing equipment management time by 20%',
        'Resolved cross-browser UI inconsistencies using Chrome DevTools and responsive debugging',
        'Designed Figma UI prototypes for the Terminal Operation System improving development efficiency by 25%',
      ],
      tech: ['ReactJS', 'JavaScript', 'Bootstrap 4', 'jQuery', 'Figma'],
      type: 'internship',
    },
  ],

  skills: [
    {
      id: 'skill-languages',
      category: 'Languages',
      icon: '▲',
      items: [
        { name: 'HTML5 & CSS3', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'SQL', level: 80 },
      ],
    },
    {
      id: 'skill-frameworks',
      category: 'Frameworks & Libraries',
      icon: '◈',
      items: [
        { name: 'ReactJS / NextJS', level: 90 },
        { name: 'React Native', level: 85 },
        { name: 'ExpressJS', level: 85 },
        { name: 'Tanstack Query', level: 85 },
        { name: 'Zustand / Redux', level: 85 },
      ],
    },
    {
      id: 'skill-devops',
      category: 'DevOps & Cloud',
      icon: '⬡',
      items: [
        { name: 'Git / CI/CD', level: 90 },
        { name: 'Figma', level: 85 },
        { name: 'Docker / DigitalOcean', level: 80 },
        { name: 'AWS / Firebase', level: 75 },
        { name: 'Testing (Jest)', level: 75 },
      ],
    },
  ],
};
