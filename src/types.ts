export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  link: string;
  behance?: string;
  imageColor: string;
  image?: string;
}

export interface Skill {
  name: string;
  category: 'Frontend' | 'Backend' | 'Design' | 'Tools';
}
