'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { use } from 'react';
import Navigation from '@/components/Navigation';
import ProgressBar from '@/components/ProgressBar';
import { paths } from '@/data/paths';
import { courses } from '@/data/courses';
import { getProgress, isLessonComplete } from '@/lib/progress';
import { LessonData } from '@/lib/types';

interface Props {
  params: Promise<{ pathId: string; courseId: string }>;
}

export default function CoursePage({ params }: Props) {
  const { pathId, courseId } = use(params);
  const path = paths.find(p => p.id === pathId);
  const course = courses.find(c => c.id === courseId);

  const [lessonMeta, setLessonMeta] = useState<Record<string, { title: string; duration: string; description: string }>>({});
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!course) return;
    const progress = getProgress();
    setCompleted(new Set(progress.completedLessons));

    // Load lesson metadata dynamically
    const loadMeta = async () => {
      const meta: Record<string, { title: string; duration: string; description: string }> = {};
      for (const id of course.lessonIds) {
        try {
          const mod = await import(`@/data/lessons/${id}`);
          const lesson = mod.default as LessonData;
          meta[id] = { title: lesson.title, duration: lesson.duration, description: lesson.description };
        } catch {
          meta[id] = { title: id, duration: '5 min', description: '' };
        }
      }
      setLessonMeta(meta);
    };
    loadMeta();
  }, [courseId]);

  if (!path || !course) return <div className="min-h-screen bg-[#0F1729] flex items-center justify-center text-[#8A9BB8]">Course not found</div>;

  const completedCount = course.lessonIds.filter(id => completed.has(id)).length;
  const progress = Math.round((completedCount / course.lessonIds.length) * 100);

  return (
    <div className="min-h-screen bg-[#0F1729]">
      <Navigation breadcrumbs={[
        { label: path.title, href: `/paths/${pathId}` },
        { label: course.title },
      ]} />

      {/* Course hero */}
      <div className="border-b border-[#243050] bg-[#141E35]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: path.accentColor }}>
            {path.title}
          </p>
          <h1 className="text-2xl font-bold text-[#F0F4FF] mb-2">{course.title}</h1>
          <p className="text-[#8A9BB8] mb-4">{course.description}</p>
          <div className="flex items-center gap-4">
            <div className="flex-1 max-w-sm">
              <ProgressBar value={progress} label={`${completedCount}/${course.lessonIds.length} lessons`} color={path.accentColor} />
            </div>
          </div>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="space-y-3">
          {course.lessonIds.map((lessonId, i) => {
            const meta = lessonMeta[lessonId];
            const done = completed.has(lessonId);
            const isFirst = i === 0;
            const prevDone = i === 0 || completed.has(course.lessonIds[i - 1]);

            return (
              <Link key={lessonId} href={`/paths/${pathId}/courses/${courseId}/lessons/${lessonId}`}>
                <div className="group rounded-xl bg-[#1A2540] border border-[#243050] hover:border-[#4A5A78] p-5 transition-all duration-200 cursor-pointer flex items-center gap-4">
                  {/* Step circle */}
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 border-2 ${
                    done
                      ? 'bg-[#2ECC71]/20 border-[#2ECC71] text-[#2ECC71]'
                      : 'bg-[#243050] border-[#4A5A78] text-[#8A9BB8]'
                  }`}>
                    {done ? '✓' : i + 1}
                  </div>

                  <div className="flex-1 min-w-0">
                    {meta ? (
                      <>
                        <p className="font-semibold text-[#F0F4FF] truncate">{meta.title}</p>
                        {meta.description && (
                          <p className="text-sm text-[#8A9BB8] mt-0.5 line-clamp-1">{meta.description}</p>
                        )}
                      </>
                    ) : (
                      <div className="h-4 w-48 bg-[#243050] rounded animate-pulse" />
                    )}
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    {meta && (
                      <span className="text-xs text-[#4A5A78]">{meta.duration}</span>
                    )}
                    <svg className="w-4 h-4 text-[#4A5A78] group-hover:text-[#8A9BB8] transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
