import { paths } from '@/data/paths';
import { courses } from '@/data/courses';
import { PathData, CourseData, LessonData } from './types';

export function getPath(pathId: string): PathData | undefined {
  return paths.find(p => p.id === pathId);
}

export function getCourse(courseId: string): CourseData | undefined {
  return courses.find(c => c.id === courseId);
}

export function getCoursesForPath(pathId: string): CourseData[] {
  return courses.filter(c => c.pathId === pathId).sort((a, b) => a.order - b.order);
}

export function getAllLessonIdsForPath(pathId: string): string[] {
  return getCoursesForPath(pathId).flatMap(c => c.lessonIds);
}

export function getAllLessonIdsForCourse(courseId: string): string[] {
  return getCourse(courseId)?.lessonIds ?? [];
}

export async function getLesson(lessonId: string): Promise<LessonData | null> {
  try {
    const mod = await import(`@/data/lessons/${lessonId}`);
    return mod.default as LessonData;
  } catch {
    return null;
  }
}

export function getPreviousLesson(currentLessonId: string, courseId: string): string | null {
  const course = getCourse(courseId);
  if (!course) return null;
  const idx = course.lessonIds.indexOf(currentLessonId);
  return idx > 0 ? course.lessonIds[idx - 1] : null;
}

export function getNextLesson(currentLessonId: string, courseId: string): string | null {
  const course = getCourse(courseId);
  if (!course) return null;
  const idx = course.lessonIds.indexOf(currentLessonId);
  return idx >= 0 && idx < course.lessonIds.length - 1 ? course.lessonIds[idx + 1] : null;
}
