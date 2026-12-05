export const profile = {
  name: 'Kartik Rastogi',
  role: 'Computer Science Engineer · Full-Stack Developer · Problem Solver',
  tagline: 'Building things that actually work.',
  roles: [
    'Full-Stack Developer',
    'Backend Developer',
    'Competitive Programmer',
    'AI/ML Enthusiast',
  ],
  email: 'kartik35_soe@jnu.ac.in',
  github: 'https://github.com/kartikrastogi18',
  linkedin: 'https://www.linkedin.com/in/kartik-rastogi-113236325/',
  resumeUrl: '/resume.pdf',
  location: 'Jawaharlal Nehru University, New Delhi',
  photo: '/kartik.jpg',
}

export const about = {
  paragraphs: [
    "I'm a third-year Computer Science student at Jawaharlal Nehru University, living somewhere between a terminal and a whiteboard — architecting backend systems by day and hunting down edge cases in DSA problems by night.",
    'My craft leans toward full-stack and backend engineering: APIs that hold their ground under real traffic, schemas that don\u2019t buckle at scale, and interfaces that quietly get out of the user\u2019s way. FitConnect, BugHunter-AI, and Nirmaan are proof of concept turned proof of execution — from real-time fitness platforms and RAG-powered code investigation to multi-role construction management, built with production-grade tooling instead of toy demos.',
    '500+ problems deep on LeetCode and 700+ across the wider DSA/CP landscape, competitive programming has stopped being a hobby and become instinct — a way of reasoning about correctness and complexity before a single line of code gets written. Beyond the backend, I actively work with Deep Learning, Generative AI, RAG, and Agentic AI — building models and intelligent systems with PyTorch, Scikit-learn, Pandas, NumPy, and SHAP, and treating machine learning less as a buzzword and more as another tool for solving real problems.',
  ],
}

export const skills = [
  'C++',
  'C',
  'Python',
  'JavaScript',
  'SQL',
  'React',
  'HTML',
  'CSS',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'FastAPI',
  'Flask',
  'Socket.IO',
  'PostgreSQL',
  'MySQL',
  'SQLite',
  'MongoDB',
  'PyTorch',
  'Docker',
  'Git',
  'Postman',
  'Vercel',
  'Machine Learning',
]

export const aimlFocus = [
  'PyTorch',
  'Generative AI',
  'RAG',
  'Agentic AI',
  'Deep Learning',
  'Scikit-learn',
  'Pandas',
  'NumPy',
  'SHAP',
]

export const projects = [
  {
    id: 'fitconnect',
    name: 'FitConnect',
    tag: 'Full-Stack Fitness Platform',
    description:
      'A full-stack fitness platform with JWT authentication, real-time coaching chat, and integrated Stripe payments — deployed on Vercel and Render with PostgreSQL.',
    tech: ['React', 'Vite', 'Tailwind', 'Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'Socket.IO', 'Stripe'],
    features: [
      'JWT authentication with OTP verification and role-based access',
      'Real-time messaging via Socket.IO',
      'Stripe payment integration for premium trainer chats',
      'Deployed on Vercel and Render with PostgreSQL & Sequelize ORM',
    ],
    github: 'https://github.com/kartikrastogi18/FitConnect',
    live: 'https://fit-connect-plum-nine.vercel.app/',
    year: '2024',
  },
  {
    id: 'bughunter-ai',
    name: 'BugHunter-AI',
    tag: 'AI Code Investigation Platform',
    description:
      'An AI-powered code investigation platform for repository analysis, semantic code search, and automated bug detection using RAG and machine learning.',
    tech: ['React', 'Node.js', 'Python', 'PostgreSQL', 'PyTorch', 'RAG'],
    features: [
      'Repository code ingestion and automated bug detection',
      'Embedding-based storage and semantic code search with RAG',
      'ML-based defect classification powered by PyTorch',
      'AI-assisted root cause analysis for faster debugging',
    ],
    github: 'https://github.com/kartikrastogi18/BugHunter-AI',
    live: null,
    year: '2026',
  },
  {
    id: 'nirmaan-software',
    name: 'Nirmaan (BuildPulse Pro)',
    tag: 'Construction Management Platform',
    description:
      'A multi-role construction management platform for project owners, managers, architects, and contractors to streamline site operations end-to-end.',
    tech: ['Python', 'Flask', 'JavaScript', 'HTML', 'CSS', 'REST APIs', 'JSON'],
    features: [
      'Multi-role access for owners, managers, architects, and contractors',
      'Project tracking, task delegation, and daily site reports',
      'Labour attendance and material requisition with approval workflows',
      'Blueprint review, finance management, and client portal modules',
    ],
    github: 'https://github.com/kartikrastogi18/nirmaan-software',
    live: 'https://nirmaan-software-1.onrender.com/',
    year: '2026',
  },
  {
    id: 'flappy-dqn',
    name: 'Flappy Bird DQN',
    tag: 'Reinforcement Learning',
    description:
      'A Deep Q-Network agent trained to play Flappy Bird from raw game state, using experience replay for stable learning.',
    tech: ['Python', 'PyTorch', 'Gymnasium', 'DQN', 'Replay Memory'],
    features: [
      'Custom DQN architecture in PyTorch',
      'Experience replay memory for stability',
      'Reward shaping and training visualization',
    ],
    github: 'https://github.com/kartikrastogi18',
    live: null,
    year: '2023',
  },
]

export const education = [
  {
    institute: 'Jawaharlal Nehru University',
    degree: 'B.Tech in Computer Science',
    detail: 'CGPA: 7.23 / 9.0',
    period: 'Aug 2024 – Present',
    location: 'New Delhi',
  },
  {
    institute: 'Class XII (Senior Secondary)',
    degree: 'CBSE Board · 93% · JEE Advanced 2024 Qualified',
    detail: 'PCM',
    period: '2023 – 2024',
    location: 'India',
  },
]

export const experience = [
  {
    role: 'Vice President',
    org: 'Megawhats Quiz Club, JNU',
    period: 'Ongoing',
    description:
      'Steering quiz strategy and operations for the university\u2019s quiz club — orchestrating inter-college events, coordinating logistics, and mentoring newer members into sharper quizzers.',
  },
  {
    role: 'Treasurer',
    org: 'LOOP — The Development Club, JNU',
    period: 'Ongoing',
    description:
      'Managing finances and resource planning for JNU\u2019s development club, while staying hands-on with the technical side — building internal tools and running peer sessions on DSA and web development.',
  },
  {
    role: 'Event Organizer',
    org: 'Hackathons & Technical Events',
    period: '2023 – Present',
    description:
      'Helped plan and run hackathons and technical events end-to-end, from problem statements and logistics to mentoring participant teams.',
  },
]

export const achievements = [
  { value: '700+', label: 'DSA / CP Problems Solved' },
  { value: 'Top 3', label: 'Co.L.D CP Challenge 2.0 — Codeforces Marathon' },
  { value: 'Scholar', label: 'Reliance Foundation Undergraduate Scholarship' },
]

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]
