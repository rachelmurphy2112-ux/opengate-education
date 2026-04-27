'use client';

import dynamic from 'next/dynamic';
import { LessonVideoProps } from '@/remotion/LessonVideo';

const PlayerCore = dynamic(() => import('./PlayerCore'), {
  ssr: false,
  loading: () => (
    <div
      className="w-full flex flex-col items-center justify-center gap-4 bg-[#090E1B] rounded-xl"
      style={{ aspectRatio: '16/9' }}
    >
      <div className="w-10 h-10 border-2 border-[#F5A623] border-t-transparent rounded-full animate-spin" />
      <span className="text-sm text-[#4A5A78]">Loading video…</span>
    </div>
  ),
});

export interface VideoPlayerProps extends LessonVideoProps {
  duration?: string;
}

export default function VideoPlayer(props: VideoPlayerProps) {
  return (
    <div className="rounded-2xl overflow-hidden border border-[#243050] shadow-lg shadow-black/40">
      <PlayerCore {...props} />

      <details className="group border-t border-[#243050] bg-[#141E35]">
        <summary className="flex items-center gap-2 px-5 py-3.5 cursor-pointer select-none text-sm font-medium text-[#8A9BB8] hover:text-[#F0F4FF] transition-colors list-none">
          <svg className="w-4 h-4 transition-transform duration-200 group-open:rotate-90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
          Transcript
        </summary>
        <div className="px-5 pb-5 pt-3 text-sm text-[#8A9BB8] leading-7 whitespace-pre-line border-t border-[#243050]">
          {props.script
            .replace(/\*\*(.*?)\*\*/g, '$1')
            .replace(/\[[\d,\s\-]+\]/g, '')
            .replace(/^Answer:\s*/m, '')
            .trim()}
        </div>
      </details>
    </div>
  );
}
