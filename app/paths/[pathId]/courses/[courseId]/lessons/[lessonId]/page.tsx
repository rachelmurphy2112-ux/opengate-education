'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '@/components/Navigation';
import VideoPlayer from '@/components/VideoPlayer';
import Flashcards from '@/components/Flashcards';
import ConceptMap from '@/components/ConceptMap';
import Quiz from '@/components/Quiz';
import { paths } from '@/data/paths';
import { courses } from '@/data/courses';
import { markLessonComplete, isLessonComplete } from '@/lib/progress';
import { LessonData } from '@/lib/types';

interface Props {
  params: Promise<{ pathId: string; courseId: string; lessonId: string }>;
}

type Section = 'video' | 'flashcards' | 'conceptmap' | 'quiz';
const SECTION_ORDER: Section[] = ['video', 'flashcards', 'conceptmap', 'quiz'];
const SECTIONS = [
  { id: 'video' as Section,      label: 'Video',       icon: '▶' },
  { id: 'flashcards' as Section, label: 'Flashcards',  icon: '🃏' },
  { id: 'conceptmap' as Section, label: 'Concept Map', icon: '🗺' },
  { id: 'quiz' as Section,       label: 'Quiz',        icon: '✏️' },
];

export default function LessonPage({ params }: Props) {
  const { pathId, courseId, lessonId } = use(params);
  const path = paths.find(p => p.id === pathId);
  const course = courses.find(c => c.id === courseId);

  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [activeSection, setActiveSection] = useState<Section>('video');
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(true);
  const prevIndex = useRef(0);

  useEffect(() => {
    const load = async () => {
      try {
        const mod = await import(`@/data/lessons/${lessonId}`);
        setLesson(mod.default as LessonData);
      } catch { setLesson(null); }
      setLoading(false);
    };
    load();
    setCompleted(isLessonComplete(lessonId));
  }, [lessonId]);

  function switchSection(next: Section) {
    prevIndex.current = SECTION_ORDER.indexOf(activeSection);
    setActiveSection(next);
  }

  function handleQuizComplete(score: number) {
    if (score >= 70) { markLessonComplete(lessonId, score); setCompleted(true); }
  }

  const lessonIndex = course?.lessonIds.indexOf(lessonId) ?? -1;
  const prevLessonId = lessonIndex > 0 ? course?.lessonIds[lessonIndex - 1] : null;
  const nextLessonId = lessonIndex >= 0 && lessonIndex < (course?.lessonIds.length ?? 0) - 1
    ? course?.lessonIds[lessonIndex + 1] : null;

  const currentIndex = SECTION_ORDER.indexOf(activeSection);
  const dir = currentIndex > prevIndex.current ? 1 : -1;

  if (loading) return (
    <div className="min-h-screen bg-[#0F1729]">
      <Navigation />
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-[#F5A623] border-t-transparent rounded-full animate-spin" />
      </div>
    </div>
  );

  if (!lesson) return (
    <div className="min-h-screen bg-[#0F1729]">
      <Navigation />
      <div className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-6xl mb-4">🚧</p>
        <h1 className="text-2xl font-bold text-[#F0F4FF] mb-2">Lesson Coming Soon</h1>
        <p className="text-[#8A9BB8] mb-6">This lesson is being prepared.</p>
        <Link href={`/paths/${pathId}/courses/${courseId}`} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1A2540] border border-[#243050] text-[#F0F4FF] hover:border-[#4A5A78] transition-all">
          ← Back to Course
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0F1729]">
      <Navigation breadcrumbs={[
        { label: path?.title ?? '', href: `/paths/${pathId}` },
        { label: course?.title ?? '', href: `/paths/${pathId}/courses/${courseId}` },
        { label: lesson.title },
      ]} />

      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div className="mb-6" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <div className="flex items-center gap-2 mb-2">
            {completed && (
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#2ECC71]/10 text-[#2ECC71] border border-[#2ECC71]/30">
                ✓ Complete
              </span>
            )}
            <span className="text-xs text-[#4A5A78]">{lesson.duration}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#F0F4FF]">{lesson.title}</h1>
          <p className="text-[#8A9BB8] mt-2">{lesson.description}</p>
        </motion.div>

        {/* Tabs */}
        <motion.div className="flex gap-1 bg-[#141E35] p-1 rounded-xl mb-6 overflow-x-auto" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28, delay: 0.08 }}>
          {SECTIONS.map(s => (
            <button key={s.id} onClick={() => switchSection(s.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all flex-shrink-0 ${
                activeSection === s.id ? 'bg-[#1A2540] text-[#F0F4FF] shadow-sm' : 'text-[#8A9BB8] hover:text-[#F0F4FF]'
              }`}>
              <span>{s.icon}</span><span>{s.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Animated content */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, x: dir * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -30 }}
            transition={{ duration: 0.2, ease: 'easeInOut' }}
          >
            {activeSection === 'video' && (
              <div>
                <VideoPlayer
                  title={lesson.title}
                  script={lesson.videoScript}
                  accentColor={path?.accentColor ?? '#F5A623'}
                  pathIcon={path?.icon ?? '📊'}
                  pathTitle={path?.title ?? ''}
                />
                <div className="mt-4 flex justify-end">
                  <button onClick={() => switchSection('flashcards')} className="px-5 py-2.5 rounded-xl bg-[#F5A623] text-[#0F1729] font-semibold text-sm hover:bg-[#E09610] transition-colors">
                    Next: Flashcards →
                  </button>
                </div>
              </div>
            )}

            {activeSection === 'flashcards' && (
              <div>
                <div className="rounded-2xl bg-[#141E35] border border-[#243050] p-6">
                  <Flashcards cards={lesson.flashcards} />
                </div>
                <div className="mt-4 flex justify-between">
                  <button onClick={() => switchSection('video')} className="px-5 py-2.5 rounded-xl border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] transition-all text-sm font-medium">← Video</button>
                  <button onClick={() => switchSection('conceptmap')} className="px-5 py-2.5 rounded-xl bg-[#F5A623] text-[#0F1729] font-semibold text-sm hover:bg-[#E09610] transition-colors">Next: Concept Map →</button>
                </div>
              </div>
            )}

            {activeSection === 'conceptmap' && (
              <div>
                <ConceptMap data={lesson.conceptMap} />
                <div className="mt-4 flex justify-between">
                  <button onClick={() => switchSection('flashcards')} className="px-5 py-2.5 rounded-xl border border-[#243050] text-[#8A9BB8] hover:text-[#F0F4FF] hover:border-[#4A5A78] transition-all text-sm font-medium">← Flashcards</button>
                  <button onClick={() => switchSection('quiz')} className="px-5 py-2.5 rounded-xl bg-[#F5A623] text-[#0F1729] font-semibold text-sm hover:bg-[#E09610] transition-colors">Next: Quiz →</button>
                </div>
              </div>
            )}

            {activeSection === 'quiz' && (
              <div>
                <div className="rounded-2xl bg-[#141E35] border border-[#243050] p-6">
                  <Quiz questions={lesson.quiz} onComplete={handleQuizComplete} />
                </div>
                {completed && (
                  nextLessonId
                    ? <Link href={`/paths/${pathId}/courses/${courseId}/lessons/${nextLessonId}`} className="block w-full mt-4 py-3 text-center rounded-xl bg-[#2ECC71] text-[#0F1729] font-bold text-sm hover:bg-[#27AE60] transition-colors">Next Lesson →</Link>
                    : <Link href={`/paths/${pathId}/courses/${courseId}`} className="block w-full mt-4 py-3 text-center rounded-xl bg-[#2ECC71] text-[#0F1729] font-bold text-sm hover:bg-[#27AE60] transition-colors">✓ Course Complete — Back to Course</Link>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Lesson nav */}
        <div className="flex justify-between mt-10 pt-6 border-t border-[#243050]">
          {prevLessonId
            ? <Link href={`/paths/${pathId}/courses/${courseId}/lessons/${prevLessonId}`} className="text-sm text-[#8A9BB8] hover:text-[#F0F4FF] transition-colors">← Previous Lesson</Link>
            : <div />}
          {nextLessonId
            ? <Link href={`/paths/${pathId}/courses/${courseId}/lessons/${nextLessonId}`} className="text-sm text-[#8A9BB8] hover:text-[#F0F4FF] transition-colors">Next Lesson →</Link>
            : <div />}
        </div>
      </main>
    </div>
  );
}
