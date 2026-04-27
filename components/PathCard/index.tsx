'use client';

import Link from 'next/link';
import ProgressBar from '@/components/ProgressBar';
import { PathData } from '@/lib/types';

interface PathCardProps {
  path: PathData;
  progress: number;
  completedLessons: number;
}

const levelLabel = (progress: number) => {
  if (progress === 0) return 'Not started';
  if (progress === 100) return 'Complete';
  return 'In progress';
};

export default function PathCard({ path, progress, completedLessons }: PathCardProps) {
  return (
    <Link href={`/paths/${path.id}`}>
      <div
        className="group relative rounded-2xl p-6 border border-[#243050] hover:border-[#4A5A78] transition-all duration-200 cursor-pointer overflow-hidden"
        style={{ backgroundColor: path.color }}
      >
        {/* Glow accent */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 rounded-2xl"
          style={{ background: `radial-gradient(circle at top left, ${path.accentColor}, transparent 70%)` }}
        />

        <div className="relative">
          <div className="flex items-start justify-between mb-4">
            <span className="text-4xl">{path.icon}</span>
            <span
              className="text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{
                backgroundColor: `${path.accentColor}22`,
                color: path.accentColor,
              }}
            >
              {levelLabel(progress)}
            </span>
          </div>

          <div className="mb-1">
            <p className="text-xs font-medium uppercase tracking-wider mb-0.5" style={{ color: path.accentColor }}>
              {path.subtitle}
            </p>
            <h3 className="text-lg font-bold text-[#F0F4FF] leading-tight">{path.title}</h3>
          </div>

          <p className="text-sm text-[#8A9BB8] leading-relaxed mb-5 line-clamp-2">{path.description}</p>

          <div className="space-y-2">
            <ProgressBar value={progress} showPercent={false} size="sm" color={path.accentColor} />
            <div className="flex justify-between text-xs text-[#8A9BB8]">
              <span>{completedLessons}/{path.totalLessons} lessons</span>
              <span>{path.courseIds.length} courses</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
