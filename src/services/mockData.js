/**
 * Central mock data for courses, lessons, users, and WhatsApp-style orders.
 * In a real app this would come from an API.
 */

export const WHATSAPP_PHONE = '15551234567' // E.164 without + for wa.me

export const mockCourses = [
  {
    id: 'c1',
    title: 'Full-Stack Web Development',
    shortDescription: 'Build production apps with React, Node, and databases.',
    description:
      'A complete journey from HTML/CSS fundamentals to deploying scalable full-stack applications. Includes projects, code reviews, and career tips.',
    price: 89.99,
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&q=80',
    featured: true,
    instructor: 'Sarah Chen',
    durationHours: 42,
    level: 'Intermediate',
    lessons: [
      { id: 'l1', title: 'Welcome & setup', durationMin: 12, order: 1 },
      { id: 'l2', title: 'React fundamentals', durationMin: 45, order: 2 },
      { id: 'l3', title: 'State & hooks deep dive', durationMin: 38, order: 3 },
      { id: 'l4', title: 'REST APIs & Node', durationMin: 52, order: 4 },
      { id: 'l5', title: 'Auth & deployment', durationMin: 41, order: 5 },
    ],
  },
  {
    id: 'c2',
    title: 'UI/UX Design Systems',
    shortDescription: 'Design tokens, components, and handoff to developers.',
    description:
      'Learn to craft cohesive design systems in Figma, document components, and collaborate with engineering teams using modern workflows.',
    price: 64.5,
    thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80',
    featured: true,
    instructor: 'Marcus Webb',
    durationHours: 18,
    level: 'Beginner',
    lessons: [
      { id: 'l1', title: 'Design thinking', durationMin: 20, order: 1 },
      { id: 'l2', title: 'Color & type scale', durationMin: 35, order: 2 },
      { id: 'l3', title: 'Component library', durationMin: 48, order: 3 },
    ],
  },
  {
    id: 'c3',
    title: 'Data Science with Python',
    shortDescription: 'Pandas, visualization, and intro to ML.',
    description:
      'Hands-on data analysis with Python. Covers pandas, matplotlib, scikit-learn basics, and how to communicate insights.',
    price: 79.0,
    thumbnail: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
    featured: true,
    instructor: 'Dr. Amina Okoro',
    durationHours: 30,
    level: 'Intermediate',
    lessons: [
      { id: 'l1', title: 'Python refresher', durationMin: 25, order: 1 },
      { id: 'l2', title: 'Pandas workflows', durationMin: 55, order: 2 },
      { id: 'l3', title: 'Visualization', durationMin: 40, order: 3 },
      { id: 'l4', title: 'Intro to ML', durationMin: 60, order: 4 },
    ],
  },
  {
    id: 'c4',
    title: 'DevOps & CI/CD',
    shortDescription: 'Docker, GitHub Actions, and cloud basics.',
    description:
      'Ship confidently with containers, pipelines, and observability patterns used by modern teams.',
    price: 55.0,
    thumbnail: 'https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?w=800&q=80',
    featured: false,
    instructor: 'Jordan Lee',
    durationHours: 22,
    level: 'Advanced',
    lessons: [
      { id: 'l1', title: 'Containers 101', durationMin: 30, order: 1 },
      { id: 'l2', title: 'CI pipelines', durationMin: 44, order: 2 },
    ],
  },
  {
    id: 'c5',
    title: 'Public Speaking for Tech',
    shortDescription: 'Slides, storytelling, and confident delivery.',
    description:
      'Turn complex ideas into clear talks. Practice structure, visuals, and Q&A handling.',
    price: 39.99,
    thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    featured: false,
    instructor: 'Elena Ruiz',
    durationHours: 8,
    level: 'Beginner',
    lessons: [
      { id: 'l1', title: 'Story arc', durationMin: 18, order: 1 },
      { id: 'l2', title: 'Live practice', durationMin: 25, order: 2 },
    ],
  },
  {
    id: 'c6',
    title: 'Mobile Apps with React Native',
    shortDescription: 'Cross-platform apps with native feel.',
    description:
      'Navigation, lists, animations, and app store readiness for iOS and Android.',
    price: 72.0,
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80',
    featured: true,
    instructor: 'Chris Park',
    durationHours: 28,
    level: 'Intermediate',
    lessons: [
      { id: 'l1', title: 'RN environment', durationMin: 22, order: 1 },
      { id: 'l2', title: 'Navigation patterns', durationMin: 36, order: 2 },
      { id: 'l3', title: 'Lists & performance', durationMin: 33, order: 3 },
    ],
  },
]

/** Seeded mock users for the admin "View users" screen (read-only demo). */
export const mockPlatformUsers = [
  { id: 'u1', name: 'Alex Rivera', email: 'alex@example.com', role: 'student', joined: '2025-11-02' },
  { id: 'u2', name: 'Jamie Fox', email: 'jamie@example.com', role: 'student', joined: '2025-12-18' },
  { id: 'u3', name: 'Admin Demo', email: 'admin@academy.com', role: 'admin', joined: '2025-01-01' },
]

/** Mock WhatsApp order requests (admin visibility). */
export const mockWhatsappOrders = [
  {
    id: 'o1',
    courseTitle: 'Full-Stack Web Development',
    courseId: 'c1',
    userEmail: 'alex@example.com',
    message: 'Interested in cohort start date.',
    status: 'pending',
    createdAt: '2026-04-01T10:00:00Z',
  },
  {
    id: 'o2',
    courseTitle: 'Data Science with Python',
    courseId: 'c3',
    userEmail: 'jamie@example.com',
    message: 'Group discount?',
    status: 'contacted',
    createdAt: '2026-03-28T14:30:00Z',
  },
]

export const testimonials = [
  {
    id: 't1',
    name: 'Priya N.',
    role: 'Frontend developer',
    text: 'Clear structure and projects I could put in my portfolio immediately.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
  },
  {
    id: 't2',
    name: 'Daniel K.',
    role: 'Career switcher',
    text: 'The pace was perfect. Support on Discord made a huge difference.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
  },
  {
    id: 't3',
    name: 'Morgan L.',
    role: 'Product designer',
    text: 'Professional production quality. Feels like a real bootcamp.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80',
  },
]
