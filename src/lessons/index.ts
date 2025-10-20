// Lesson Management System
// This file defines the structure and organization of all lessons

// Import lesson content from separate files
import { projectSetupLessons } from './01-project-setup';
import { tailwindConfigLessons } from './02-tailwind-config';
import { reactProjectLessons } from './03-react-project';
import { gitTerminalLessons } from './04-git-terminal';

export interface LessonContent {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  objectives: string[];
  prerequisites: string[];
  content: {
    theory: string;
    practice: string;
    examples: string[];
    exercises: string[];
  };
  resources: {
    links: string[];
    tools: string[];
    documentation: string[];
  };
  assessment: {
    questions: string[];
    tasks: string[];
  };
}

export interface LessonSection {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  lessons: LessonContent[];
}

export const lessonStructure: LessonSection[] = [
  {
    id: 'project-setup',
    title: 'Project Setup',
    description: 'Development environment and project initialization',
    icon: '⚙️',
    color: 'blue',
    lessons: projectSetupLessons
  },
  {
    id: 'tailwind-config',
    title: 'Tailwind Configuration',
    description: 'Styling and design system setup',
    icon: '🎨',
    color: 'purple',
    lessons: tailwindConfigLessons
  },
  {
    id: 'react-project',
    title: 'React Mini Project',
    description: 'Building interactive components and applications',
    icon: '⚛️',
    color: 'cyan',
    lessons: reactProjectLessons
  },
  {
    id: 'git-terminal',
    title: 'Git & Terminal Basics',
    description: 'Version control and command line essentials',
    icon: '🔧',
    color: 'green',
    lessons: gitTerminalLessons
  }
];

// Utility functions for lesson management
export const getLessonById = (id: string): LessonContent | undefined => {
  for (const section of lessonStructure) {
    const lesson = section.lessons.find(lesson => lesson.id === id);
    if (lesson) return lesson;
  }
  return undefined;
};

export const getSectionById = (id: string): LessonSection | undefined => {
  return lessonStructure.find(section => section.id === id);
};

export const getAllLessons = (): LessonContent[] => {
  return lessonStructure.flatMap(section => section.lessons);
};

export const getLessonsByDifficulty = (difficulty: 'beginner' | 'intermediate' | 'advanced'): LessonContent[] => {
  return getAllLessons().filter(lesson => lesson.difficulty === difficulty);
};