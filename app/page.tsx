'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import PathCard from '@/components/PathCard';
import { paths } from '@/data/paths';
import { courses } from '@/data/courses';
import { getProgress, getPathProgress } from '@/lib/progress';

const STATS = [
  { value: '149', label: 'Lessons' },
  { value: '10',  label: 'Learning Paths' },
  { value: '30',  label: 'Courses' },
  { value: '596', label: 'Learning Components' },
];

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};
const cardVariant = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.38, ease: 'easeOut' as const } },
};

export default function HomePage() {
  const [pathProgress, setPathProgress]       = useState<Record<string, number>>({});
  const [completedByPath, setCompletedByPath] = useState<Record<string, number>>({});
  const [totalCompleted, setTotalCompleted]   = useState(0);
  const [streak, setStreak]                   = useState(0);
  const [nextLessonHref, setNextLessonHref]   = useState<string | null>(null);

  useEffect(() => {
    const progress = getProgress();
    const pp: Record<string, number> = {};
    const cb: Record<string, number> = {};

    for (const path of paths) {
      const allIds = courses.filter(c => c.pathId === path.id).flatMap(c => c.lessonIds);
      pp[path.id] = getPathProgress(allIds);
      cb[path.id] = allIds.filter(id => progress.completedLessons.includes(id)).length;
    }

    setPathProgress(pp);
    setCompletedByPath(cb);
    setTotalCompleted(progress.completedLessons.length);
    setStreak(progress.streakDays);

    for (const path of paths) {
      const allCourses = courses.filter(c => c.pathId === path.id).sort((a, b) => a.order - b.order);
      for (const course of allCourses) {
        const nextId = course.lessonIds.find(id => !progress.completedLessons.includes(id));
        if (nextId) { setNextLessonHref(`/paths/${path.id}/courses/${course.id}/lessons/${nextId}`); return; }
      }
    }
  }, []);

  const totalLessons = paths.reduce((sum, p) => sum + p.totalLessons, 0);
  const overallPct   = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0;
  const hasProgress  = totalCompleted > 0;

  return (
    <div className="min-h-screen bg-[#0F1729]">
      {/* Top bar */}
      <header className="border-b border-[#243050] bg-[#0C1628]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="text-xl">📊</span>
            <span className="text-[#F5A623] font-bold text-lg tracking-tight">InvestLearn</span>
          </div>
          {streak > 0 && (
            <div className="flex items-center gap-2 bg-[#F5A623]/10 border border-[#F5A623]/20 rounded-full px-3.5 py-1">
              <span>🔥</span>
              <span className="text-[#F5A623] text-sm font-semibold">{streak} day streak</span>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {/* Hero */}
        <div className="pt-14 pb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[#F5A623] mb-3">
              Complete Investing Education
            </p>
            <h1
              className="text-4xl sm:text-5xl font-extrabold text-[#F0F4FF] leading-tight mb-4"
              style={{ letterSpacing: '-0.025em' }}
            >
              Master Every<br />
              <span
                className="text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(90deg, #F5A623, #FFD580)' }}
              >
                Investment
              </span>
            </h1>
            <p className="text-[#8A9BB8] text-lg max-w-xl leading-relaxed">
              From your first dollar to advanced portfolio theory — structured, in-depth courses across every major asset class.
            </p>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="flex flex-wrap gap-3 mt-7"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.12 }}
          >
            {STATS.map(s => (
              <div key={s.label} className="flex items-baseline gap-1.5 bg-[#141E35] border border-[#243050] rounded-full px-4 py-1.5">
                <span className="text-[#F0F4FF] font-bold text-sm">{s.value}</span>
                <span className="text-[#4A5A78] text-xs">{s.label}</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Progress banner */}
        {hasProgress && (
          <motion.div
            className="mb-8 rounded-2xl bg-[#141E35] border border-[#243050] p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.32, delay: 0.18 }}
          >
            <div className="flex-1">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl font-bold text-[#F0F4FF]">{totalCompleted}</span>
                <span className="text-[#8A9BB8] text-sm">/ {totalLessons} lessons complete</span>
                <span className="text-[#F5A623] font-semibold text-sm">{overallPct}%</span>
              </div>
              <div className="w-full h-2 bg-[#243050] rounded-full overflow-hidden">
                <motion.div
                  className="h-2 rounded-full bg-[#F5A623]"
                  initial={{ width: 0 }}
                  animate={{ width: `${overallPct}%` }}
                  transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
                />
              </div>
            </div>
            {nextLessonHref && (
              <Link href={nextLessonHref} className="flex-shrink-0 px-6 py-3 rounded-xl bg-[#F5A623] text-[#0F1729] font-bold text-sm hover:bg-[#E09610] transition-colors">
                Continue Learning →
              </Link>
            )}
          </motion.div>
        )}

        {/* First-visit CTA */}
        {!hasProgress && (
          <motion.div
            className="mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32, delay: 0.2 }}
          >
            <Link
              href="/paths/foundations/courses/foundations-1/lessons/foundation-1-1"
              className="inline-flex items-center gap-3 px-7 py-3.5 rounded-xl font-bold text-[#0F1729] text-base transition-transform hover:scale-[1.03]"
              style={{
                background: 'linear-gradient(135deg, #F5A623, #FFD580)',
                boxShadow: '0 0 30px rgba(245,166,35,0.22)',
              }}
            >
              <span>▶</span> Start Learning — Free
            </Link>
          </motion.div>
        )}

        {/* Path grid */}
        <motion.h2
          className="text-xl font-bold text-[#F0F4FF] mb-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.22 }}
        >
          Learning Paths
        </motion.h2>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          {paths.map(path => (
            <motion.div key={path.id} variants={cardVariant}>
              <PathCard
                path={path}
                progress={pathProgress[path.id] ?? 0}
                completedLessons={completedByPath[path.id] ?? 0}
              />
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
