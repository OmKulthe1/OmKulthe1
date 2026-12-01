/**
 * Modular skills & toolchain matrix.
 */

export interface SkillItem {
  name: string;
  note?: string;
  colorKey?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages',
    description: 'Core programming languages used across software, algorithms, and game engines.',
    items: [
      { name: 'C', colorKey: 'C' },
      { name: 'C++', colorKey: 'C++' },
      { name: 'Python', colorKey: 'Python' },
      { name: 'Java', colorKey: 'Java' },
      { name: 'JavaScript', colorKey: 'JavaScript' },
      { name: 'C#', colorKey: 'C#' },
    ],
  },
  {
    id: 'frameworks-tools',
    title: 'Frameworks & Tools',
    description: 'Backend APIs, cross-platform mobile apps, frontend web, and version control.',
    items: [
      { name: 'Django', colorKey: 'Django' },
      { name: 'Flask', colorKey: 'Flask' },
      { name: 'React.js', colorKey: 'React.js' },
      { name: 'Flutter', colorKey: 'Flutter' },
      { name: 'Git', colorKey: 'Git' },
      { name: 'GitHub', colorKey: 'GitHub' },
      { name: 'REST APIs', colorKey: 'REST APIs' },
    ],
  },
  {
    id: 'game-dev',
    title: 'Game Development',
    description: 'Real-time gameplay systems, engine tooling, and procedural content generation.',
    items: [
      { name: 'Unity', note: 'Certified', colorKey: 'Unity' },
      { name: 'Unreal Engine 5', colorKey: 'Unreal Engine 5' },
      { name: 'Godot', colorKey: 'Godot' },
      { name: 'Procedural Generation' },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML',
    description: 'Deep learning foundations, language workflows, and visual intelligence.',
    items: [
      { name: 'PyTorch', colorKey: 'PyTorch' },
      { name: 'NLP' },
      { name: 'Generative AI' },
      { name: 'Computer Vision Fundamentals' },
    ],
  },
  {
    id: 'core-concepts',
    title: 'Core Concepts',
    description: 'Computer science fundamentals applied across systems and competitions.',
    items: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Object-Oriented Programming' },
      { name: 'Problem Solving' },
    ],
  },
];
