import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
  Sequence,
} from 'remotion';

export const TITLE_FRAMES = 90;
export const FRAMES_PER_SCENE = 240;
export const END_FRAMES = 60;

function cleanScript(raw: string): string {
  return raw
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\[[\d,\s\-]+\]/g, '')
    .replace(/^Answer:\s*/m, '')
    .replace(/^#{1,3} .*/gm, '')
    .trim();
}

export function parseScenes(script: string): string[] {
  return cleanScript(script)
    .split(/\n\n+/)
    .map(p => p.replace(/\n/g, ' ').trim())
    .filter(p => p.length > 40)
    .slice(0, 6);
}

export function getTotalFrames(script: string): number {
  return TITLE_FRAMES + parseScenes(script).length * FRAMES_PER_SCENE + END_FRAMES;
}

// ── Title Card ──────────────────────────────────────────────────────────────

function TitleCard({ title, pathIcon, pathTitle, accentColor }: {
  title: string; pathIcon: string; pathTitle: string; accentColor: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconProg = spring({ frame, fps, config: { damping: 14, stiffness: 120 } });
  const titleProg = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 20, stiffness: 90 } });
  const subProg = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 20, stiffness: 90 } });
  const lineW = interpolate(frame, [28, 68], [0, 320], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const bg = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#090E1B', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {/* Ambient glow */}
      <div style={{ position: 'absolute', top: -240, right: -240, width: 700, height: 700, borderRadius: '50%', background: `radial-gradient(circle, ${accentColor}1A 0%, transparent 65%)`, opacity: bg }} />
      <div style={{ position: 'absolute', bottom: -200, left: -200, width: 500, height: 500, borderRadius: '50%', background: `radial-gradient(circle, ${accentColor}0D 0%, transparent 70%)`, opacity: bg }} />

      {/* Path label */}
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 15, fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase',
        color: accentColor,
        marginBottom: 20,
        opacity: interpolate(subProg, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(subProg, [0, 1], [18, 0])}px)`,
      }}>
        {pathIcon}&nbsp;&nbsp;{pathTitle}
      </div>

      {/* Title */}
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 58, fontWeight: 800, color: '#F0F4FF',
        textAlign: 'center', maxWidth: 920, lineHeight: 1.12,
        letterSpacing: '-0.025em',
        opacity: interpolate(titleProg, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(titleProg, [0, 1], [36, 0])}px)`,
      }}>
        {title}
      </div>

      {/* Accent line */}
      <div style={{ width: lineW, height: 3, background: accentColor, borderRadius: 2, marginTop: 30, marginBottom: 26 }} />

      {/* Sub */}
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 17, color: '#5A6A88',
        opacity: interpolate(subProg, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(subProg, [0, 1], [14, 0])}px)`,
      }}>
        Video Lesson
      </div>
    </AbsoluteFill>
  );
}

// ── Content Scene ────────────────────────────────────────────────────────────

function ContentScene({ text, sceneIndex, totalScenes, accentColor }: {
  text: string; sceneIndex: number; totalScenes: number; accentColor: string;
}) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 18, stiffness: 95 } });
  const textY = interpolate(enter, [0, 1], [32, 0]);
  const textOp = interpolate(enter, [0, 1], [0, 1]);

  const fadeOut = interpolate(frame, [FRAMES_PER_SCENE - 22, FRAMES_PER_SCENE - 4], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const progressFill = interpolate(
    frame,
    [0, FRAMES_PER_SCENE - 25],
    [(sceneIndex / totalScenes) * 100, ((sceneIndex + 1) / totalScenes) * 100],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const bgPulse = interpolate(Math.sin(frame * 0.015), [-1, 1], [0.06, 0.12]);

  return (
    <AbsoluteFill style={{ background: '#090E1B', padding: '56px 96px', display: 'flex', flexDirection: 'column', opacity: fadeOut }}>
      {/* Subtle bg glow */}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse 80% 60% at 50% 100%, ${accentColor}${Math.round(bgPulse * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`, pointerEvents: 'none' }} />

      {/* Scene dots */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginBottom: 44 }}>
        {Array.from({ length: totalScenes }, (_, i) => (
          <div key={i} style={{
            height: 7,
            width: i === sceneIndex ? 28 : 7,
            borderRadius: 4,
            background: i === sceneIndex ? accentColor : '#1E2E48',
          }} />
        ))}
      </div>

      {/* Text block */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 980, width: '100%', position: 'relative', opacity: textOp, transform: `translateY(${textY}px)` }}>
          {/* Accent bar */}
          <div style={{ position: 'absolute', left: -28, top: 4, bottom: 4, width: 4, background: accentColor, borderRadius: 2 }} />
          {/* Scene number watermark */}
          <div style={{
            position: 'absolute', right: -20, top: -20,
            fontSize: 120, fontWeight: 900, color: `${accentColor}08`,
            fontFamily: 'system-ui, -apple-system, sans-serif',
            lineHeight: 1, userSelect: 'none', pointerEvents: 'none',
          }}>
            {sceneIndex + 1}
          </div>
          <p style={{
            fontSize: 27, lineHeight: 1.78, color: '#D8E4FF',
            fontFamily: 'system-ui, -apple-system, sans-serif',
            fontWeight: 400, margin: 0, letterSpacing: '0.008em',
          }}>
            {text}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ paddingTop: 36 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 9, fontFamily: 'system-ui', fontSize: 13, color: '#3A4A68' }}>
          <span>Scene {sceneIndex + 1} of {totalScenes}</span>
          <span style={{ color: accentColor }}>{Math.round(progressFill)}%</span>
        </div>
        <div style={{ width: '100%', height: 3, background: '#141E33', borderRadius: 2 }}>
          <div style={{ width: `${progressFill}%`, height: '100%', background: accentColor, borderRadius: 2 }} />
        </div>
      </div>
    </AbsoluteFill>
  );
}

// ── End Card ─────────────────────────────────────────────────────────────────

function EndCard({ accentColor }: { accentColor: string }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = spring({ frame, fps, config: { damping: 14, stiffness: 110 } });

  return (
    <AbsoluteFill style={{ background: '#090E1B', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24 }}>
      <div style={{
        width: 88, height: 88, borderRadius: '50%',
        background: `${accentColor}18`, border: `3px solid ${accentColor}`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 38, color: accentColor,
        opacity: interpolate(prog, [0, 1], [0, 1]),
        transform: `scale(${interpolate(prog, [0, 1], [0.4, 1])})`,
      }}>
        ✓
      </div>
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 34, fontWeight: 800, color: '#F0F4FF',
        opacity: interpolate(prog, [0, 1], [0, 1]),
        transform: `translateY(${interpolate(prog, [0, 1], [20, 0])}px)`,
      }}>
        Lesson Complete
      </div>
      <div style={{
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: 18, color: accentColor,
        opacity: interpolate(prog, [0, 1], [0, 1]),
      }}>
        Continue to Flashcards →
      </div>
    </AbsoluteFill>
  );
}

// ── Root Composition ─────────────────────────────────────────────────────────

export interface LessonVideoProps {
  title: string;
  script: string;
  accentColor: string;
  pathIcon: string;
  pathTitle: string;
}

export const LessonVideo: React.FC<LessonVideoProps> = ({ title, script, accentColor, pathIcon, pathTitle }) => {
  const scenes = parseScenes(script);
  const endStart = TITLE_FRAMES + scenes.length * FRAMES_PER_SCENE;

  return (
    <AbsoluteFill style={{ background: '#090E1B' }}>
      <Sequence from={0} durationInFrames={TITLE_FRAMES}>
        <TitleCard title={title} pathIcon={pathIcon} pathTitle={pathTitle} accentColor={accentColor} />
      </Sequence>

      {scenes.map((scene, i) => (
        <Sequence key={i} from={TITLE_FRAMES + i * FRAMES_PER_SCENE} durationInFrames={FRAMES_PER_SCENE}>
          <ContentScene text={scene} sceneIndex={i} totalScenes={scenes.length} accentColor={accentColor} />
        </Sequence>
      ))}

      <Sequence from={endStart} durationInFrames={END_FRAMES}>
        <EndCard accentColor={accentColor} />
      </Sequence>
    </AbsoluteFill>
  );
};
