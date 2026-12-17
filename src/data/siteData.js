export const photos = {
  hero: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=2200&q=88',
  about: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85',
  internship: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=900&q=85',
  technical: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85',
  faculty: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85',
  students: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=85',
  workshops: 'https://images.unsplash.com/photo-1581092795360-fd1ca04f0952?auto=format&fit=crop&w=900&q=85',
  communication: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
  silicon: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
  ai: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85',
  robotics: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=85',
  software: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=85',
}

export const programmes = [
  {
    number: '01',
    title: 'Internship programmes',
    description: 'Structured, domain-focused learning with guided projects and mentor interaction.',
    image: photos.internship,
    alt: 'Close-up of a printed circuit board',
    href: '#internships',
  },
  {
    number: '02',
    title: 'Technical training',
    description: 'Build practical foundations across software, semiconductors and emerging tech.',
    image: photos.technical,
    alt: 'Students collaborating around a laptop',
    href: '#domains',
  },
  {
    number: '03',
    title: 'Faculty development',
    description: 'Relevant, adaptable upskilling designed around faculty and department priorities.',
    image: photos.faculty,
    alt: 'Educator leading a collaborative training session',
    href: '#faculty',
  },
  {
    number: '04',
    title: 'Student development',
    description: 'A practical learning journey from core concepts to confident project work.',
    image: photos.students,
    alt: 'Students studying together at a table',
    href: '#student-journey',
  },
  {
    number: '05',
    title: 'Workshops & bootcamps',
    description: 'Focused, interactive sessions for exploring a technology in depth.',
    image: photos.workshops,
    alt: 'Learners participating in a technical workshop',
    href: '#workshops',
  },
  {
    number: '06',
    title: 'Communication & career skills',
    description: 'Complement technical learning with communication and professional readiness.',
    image: photos.communication,
    alt: 'Learners discussing a project around a laptop',
    href: '#career-skills',
  },
]

export const domains = [
  {
    id: 'software',
    number: '01',
    name: 'Software development',
    kicker: 'Build for the digital world',
    image: photos.software,
    topics: ['Python', 'Java', 'Python & Java Full Stack', 'Frontend & Backend', 'Web Development', 'SQL & Databases', 'Cloud Computing', 'Application Development', 'Git & Collaboration'],
  },
  {
    id: 'ai-data',
    number: '02',
    name: 'AI, data & analytics',
    kicker: 'Turn information into insight',
    image: photos.ai,
    topics: ['Artificial Intelligence', 'Machine Learning', 'Data Science with Python', 'Data Analytics', 'Data Visualisation', 'Business Analytics', 'Project-Based Learning'],
  },
  {
    id: 'vlsi',
    number: '03',
    name: 'VLSI & semiconductor',
    kicker: 'Explore the technology inside the chip',
    image: photos.silicon,
    topics: ['Physical Design', 'Design Verification', 'RTL Design', 'Design for Test (DFT)', 'Analog Layout', 'Semiconductor Fundamentals'],
  },
  {
    id: 'robotics',
    number: '04',
    name: 'Robotics & emerging tech',
    kicker: 'Learn by building and experimenting',
    image: photos.robotics,
    topics: ['Robotics Fundamentals', 'Electronics Concepts', 'Embedded Projects', 'Microcontroller Learning', 'Automation', 'Sensor-Based Demonstrations'],
  },
]

export const journey = [
  ['01', 'Foundation', 'Build core concepts.'],
  ['02', 'Specialisation', 'Explore a chosen domain.'],
  ['03', 'Practice', 'Apply learning through exercises.'],
  ['04', 'Projects', 'Build and present outcomes.'],
  ['05', 'Career readiness', 'Prepare for interviews and work.'],
]

export const departments = [
  {
    name: 'ECE / EEE',
    options: ['VLSI', 'Analog Layout', 'RTL Design', 'Design Verification', 'DFT', 'Semiconductor', 'Robotics', 'Python'],
  },
  {
    name: 'CSE / IT',
    options: ['Python', 'Java', 'Full Stack', 'Web Development', 'AI / ML', 'Data Science', 'Cloud', 'SQL'],
  },
  {
    name: 'Mechanical / Mechatronics',
    options: ['Robotics', 'Python', 'Automation', 'Embedded Projects', 'Emerging Technologies'],
  },
  {
    name: 'BCA / B.Sc CS / IT',
    options: ['Programming', 'Full Stack', 'Web Development', 'AI', 'Data Analytics', 'Cloud'],
  },
  {
    name: 'B.Sc Electronics / Physics',
    options: ['Electronics', 'Semiconductor', 'VLSI Fundamentals', 'RTL Basics'],
  },
  {
    name: 'B.Com / BBA / BA',
    options: ['Business Analytics', 'Data Analytics', 'Digital Marketing', 'Communication'],
  },
]

export const contactDetails = {
  company: 'NIVAJRA TECHNOLOGIES PVT. LTD.',
  phone: '+91 73863 45544',
  phoneHref: 'tel:+917386345544',
  email: 'Info@nivajra.com',
  emailHref: 'mailto:Info@nivajra.com',
  whatsappUrl: 'https://wa.me/917386345544',
}
