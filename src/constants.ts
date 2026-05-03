import { Project, Skill } from './types';

export const PERSONAL_INFO = {
  name: 'Himanshu Singh',
  title: 'BCA Student | Web Developer | Designer',
  university: 'Geeta University',
  about: 'I am a passionate BCA student at Geeta University, dedicated to crafting immersive digital experiences. With a strong foundation in Web Development and a keen eye for Modern Design, I bridge the gap between functionality and aesthetics. Looking to collaborate on innovative projects and grow in the freelance ecosystem.',
  behance: 'https://www.behance.net/himanshusingh571',
  upwork: 'https://www.upwork.com/freelancers/~01c48bd353edb56330?mp_source=share',
  email: 'himanshusinghji991@gmail.com',
  socials: {
    github: 'https://github.com/himanshusingh',
    linkedin: 'https://linkedin.com/in/himanshusingh',
    twitter: 'https://twitter.com/himanshusingh',
  }
};

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern E-commerce UX',
    description: 'A full-stack e-commerce solution with a focus on minimalist aesthetics and seamless user transitions.',
    tags: ['React', 'Tailwind', 'Node.js'],
    link: '#',
    behance: PERSONAL_INFO.behance,
    imageColor: 'from-blue-600 to-indigo-900',
  },
  {
    id: '2',
    title: 'SaaS Analytics Dashboard',
    description: 'Real-time data visualization platform for monitoring business metrics with precise information density.',
    tags: ['TypeScript', 'Recharts', 'Framer Motion'],
    link: '#',
    behance: PERSONAL_INFO.behance,
    imageColor: 'from-purple-600 to-pink-900',
  },
  {
    id: '3',
    title: 'Creative Agency Portal',
    description: 'An editorial-style portfolio for a design agency featuring bold typography and smooth interactions.',
    tags: ['React', 'Next.js', 'Framer Motion'],
    link: '#',
    behance: PERSONAL_INFO.behance,
    imageColor: 'from-emerald-600 to-teal-900',
  },
];

export const SKILLS: Skill[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'Frontend' },
  { name: 'HTML5/CSS3', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Express', category: 'Backend' },
  { name: 'MongoDB', category: 'Backend' },
  { name: 'Figma', category: 'Design' },
  { name: 'Behance', category: 'Design' },
  { name: 'UI/UX Design', category: 'Design' },
  { name: 'Git & GitHub', category: 'Tools' },
  { name: 'VS Code', category: 'Tools' },
];
