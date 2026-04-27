'use client';

import { useRef, useCallback } from 'react';
import { Player, PlayerRef } from '@remotion/player';
import { LessonVideo, LessonVideoProps, getTotalFrames } from '@/remotion/LessonVideo';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const LessonVideoAny = LessonVideo as any;

interface PlayerCoreProps extends LessonVideoProps {
  // nothing extra needed
}

export default function PlayerCore(props: PlayerCoreProps) {
  const playerRef = useRef<PlayerRef>(null);
  const totalFrames = getTotalFrames(props.script);

  const handlePlay = useCallback(() => {
    playerRef.current?.play();
  }, []);

  return (
    <div className="relative w-full" style={{ aspectRatio: '16/9', background: '#090E1B', borderRadius: '0.75rem', overflow: 'hidden' }}>
      <Player
        ref={playerRef}
        component={LessonVideoAny}
        inputProps={props}
        durationInFrames={totalFrames}
        compositionWidth={1280}
        compositionHeight={720}
        fps={30}
        style={{ width: '100%', height: '100%' }}
        initialFrame={18}
        controls
        loop={false}
        clickToPlay
        showVolumeControls={false}
        initiallyShowControls
        acknowledgeRemotionLicense
      />
    </div>
  );
}
