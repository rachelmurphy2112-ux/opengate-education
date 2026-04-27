export interface ConceptMapNode {
  id: string;
  label: string;
  type: 'definition' | 'mechanism' | 'strategy' | 'risk' | 'tool';
  x: number;
  y: number;
}

export interface ConceptMapEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ConceptMap {
  nodes: ConceptMapNode[];
  edges: ConceptMapEdge[];
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctId: string;
  explanation: string;
}

export interface LessonData {
  id: string;
  courseId: string;
  pathId: string;
  order: number;
  title: string;
  duration: string;
  description: string;
  videoScript: string;
  flashcards: Flashcard[];
  conceptMap: ConceptMap;
  quiz: QuizQuestion[];
}

export interface CourseData {
  id: string;
  pathId: string;
  order: number;
  title: string;
  description: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  lessonIds: string[];
}

export interface PathData {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  color: string;
  accentColor: string;
  prerequisite?: string;
  courseIds: string[];
  totalLessons: number;
}

export interface Progress {
  completedLessons: string[];
  quizScores: Record<string, number>;
  streakDays: number;
  lastStudied: string;
  badges: string[];
}

export interface LessonSection {
  type: 'video' | 'flashcards' | 'conceptmap' | 'quiz';
  label: string;
  icon: string;
}
