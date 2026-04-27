'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { use } from 'react';
import Navigation from '@/components/Navigation';
import ProgressBar from '@/components/ProgressBar';
import { paths } from '@/data/paths';
import { courses } from '@/data/courses';
import { getProgress, getCourseProgress } from '@/lib/progress';
import { PathData, CourseData } from '@/lib/types';

interface Props {
  params: Promise<{ pathId: string }>;
}

const levelColors: Record<string, string> = {
  beginner: '#2ECC71',
  intermediate: '#F5A623',
  advanced: '#E74C3C',
};

export default function PathPage({ params }: Props) {
  const { pathId } = use(params);
  const path = paths.find(p => p.id === pathId);
  const pathCourses = courses.filter(c => c.pathId === pathId).sort((a, b) => a.order - b.order);

  const [courseProgress, setCourseProgress] = useState<Record<string, number>>({});

  useEffect(() => {
    const progress = getProgress();
    const cp: Record<string, number> = {};
    for (const course of pathCourses) {
      cp[course.id] = getCourseProgress(course.lessonIds);
    }
    setCourseProgress(cp);
  }, [pathId]);

  if (!path) return <div className="min-h-screen bg-[#0F1729] flex items-center justify-center text-[#8A9BB8]">Path not found</div>;

  const totalLessons = pathCourses.reduce((sum, c) => sum + c.lessonIds.length, 0);
  const completedLessons = pathCourses.reduce((sum, c) => {
    return sum + Math.round((courseProgress[c.id] ?? 0) / 100 * c.lessonIds.length);
  }, 0);
  const overallProgress = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;

  return (
    <div className="min-h-screen bg-[#0F1729]">
      <Navigation breadcrumbs={[{ label: path.title }]} />

      {/* Path hero */}
      <div className="border-b border-[#243050]" style={{ backgroundColor: path.color }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
          <div className="flex items-start gap-5">
            <span className="text-5xl">{path.icon}</span>
            <div className="flex-1">
              <p className="text-sm font-semibold uppercase tracking-wider mb-1" style={{ color: path.accentColor }}>
                {path.subtitle}
              </p>
              <h1 className="text-3xl font-bold text-[#F0F4FF] mb-2">{path.title}</h1>
              <p className="text-[#8A9BB8] max-w-xl">{path.description}</p>

              <div className="mt-5 flex items-center gap-6">
                <div className="flex-1 max-w-xs">
                  <ProgressBar value={overallProgress} label={`${completedLessons}/${totalLessons} lessons`} color={path.accentColor} />
                </div>
                <div className="text-sm text-[#8A9BB8]">{pathCourses.length} courses</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-4">
          {pathCourses.map((course, i) => {
            const progress = courseProgress[course.id] ?? 0;
            const isStarted = progress > 0;
            const isComplete = progress === 100;
            const firstLesson = course.lessonIds[0];

            return (
              <Link key={course.id} href={`/paths/${pathId}/courses/${course.id}`}>
                <div className="group rounded-2xl bg-[#1A2540] border border-[#243050] hover:border-[#4A5A78] p-6 transition-all duration-200 cursor-pointer">
                  <div className="flex items-start gap-4">
                    {/* Step indicator */}
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border-2 transition-all ${
                      isComplete
                        ? 'bg-[#2ECC71]/20 border-[#2ECC71] text-[#2ECC71]'
                        : isStarted
                        ? 'bg-[#F5A623]/10 border-[#F5A623] text-[#F5A623]'
                        : 'bg-[#243050] border-[#4A5A78] text-[#8A9BB8]'
                    }`}>
                      {isComplete ? '✓' : i + 1}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-1 flex-wrap">
                        <h3 className="text-lg font-bold text-[#F0F4FF]">{course.title}</h3>
                        <span
                          className="text-xs font-semibold px-2 py-0.5 rounded-full capitalize"
                          style={{
                            backgroundColor: `${levelColors[course.level]}22`,
                            color: levelColors[course.level],
                          }}
                        >
                          {course.level}
                        </span>
                      </div>
                      <p className="text-sm text-[#8A9BB8] mb-3">{course.description}</p>

                      <div className="flex items-center gap-4">
                        <ProgressBar value={progress} size="sm" showPercent={false} color={path.accentColor} />
                        <span className="text-xs text-[#8A9BB8] flex-shrink-0">{course.lessonIds.length} lessons</span>
                      </div>
                    </div>

                    <svg className="w-5 h-5 text-[#4A5A78] group-hover:text-[#8A9BB8] transition-colors flex-shrink-0 mt-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
