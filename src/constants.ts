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
    title: 'Modern To-Do List',
    description: 'A minimalist task management application with real-time syncing, drag-and-drop prioritization, and dark mode support.',
    tags: ['React', 'Firebase', 'Tailwind'],
    link: '#',
    behance: PERSONAL_INFO.behance,
    imageColor: 'from-indigo-600 to-blue-900',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '2',
    title: 'Modern Smart Calculator',
    description: 'A sleek, functional calculator with support for complex expressions, history tracking, and customizable themes.',
    tags: ['TypeScript', 'React', 'Framer Motion'],
    link: '#',
    behance: PERSONAL_INFO.behance,
    imageColor: 'from-purple-600 to-pink-900',
    image: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: '3',
    title: 'Smart Weather App',
    description: 'A dynamic weather application featuring hyper-local forecasts, interactive maps, and real-time atmospheric data.',
    tags: ['React', 'Rest API', 'Framer Motion'],
    link: '#',
    behance: PERSONAL_INFO.behance,
    imageColor: 'from-blue-400 to-indigo-900',
    image: 'https://images.unsplash.com/photo-1530563885674-66db50a1af19?auto=format&fit=crop&q=80&w=800',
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
