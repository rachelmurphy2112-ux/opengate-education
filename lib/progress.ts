'use client';

import { Progress } from './types';

const STORAGE_KEY = 'investing_platform_progress';

const defaultProgress: Progress = {
  completedLessons: [],
  quizScores: {},
  streakDays: 0,
  lastStudied: '',
  badges: [],
};

export function getProgress(): Progress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress: Progress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function markLessonComplete(lessonId: string, quizScore: number): void {
  const progress = getProgress();
  if (!progress.completedLessons.includes(lessonId)) {
    progress.completedLessons.push(lessonId);
  }
  progress.quizScores[lessonId] = quizScore;

  const today = new Date().toISOString().split('T')[0];
  if (progress.lastStudied !== today) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    progress.streakDays = progress.lastStudied === yesterday ? progress.streakDays + 1 : 1;
    progress.lastStudied = today;
  }

  saveProgress(progress);
}

export function isLessonComplete(lessonId: string): boolean {
  return getProgress().completedLessons.includes(lessonId);
}

export function getCourseProgress(lessonIds: string[]): number {
  if (lessonIds.length === 0) return 0;
  const progress = getProgress();
  const completed = lessonIds.filter(id => progress.completedLessons.includes(id)).length;
  return Math.round((completed / lessonIds.length) * 100);
}

export function getPathProgress(allLessonIds: string[]): number {
  return getCourseProgress(allLessonIds);
}

export function awardBadge(badgeId: string): void {
  const progress = getProgress();
  if (!progress.badges.includes(badgeId)) {
    progress.badges.push(badgeId);
    saveProgress(progress);
  }
}

export function hasBadge(badgeId: string): boolean {
  return getProgress().badges.includes(badgeId);
}
