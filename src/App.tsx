import { useEffect, useState } from 'react';
import { Cover } from './components/Cover';
import { Detail } from './components/Detail';
import { Frame } from './components/Frame';
import { MusicPlayer } from './components/MusicPlayer';
import { invitation } from './data/invitation';
import { useGuestName } from './hooks/useGuestName';
import { useMusic } from './hooks/useMusic';

const COVER_TRANSITION_MS = 800;

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

function isLowMotionDevice(): boolean {
  if (typeof window === 'undefined') return false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mem = (navigator as NavigatorWithMemory).deviceMemory;
  const lowMem = typeof mem === 'number' && mem <= 2;
  return reduced || lowMem;
}

export function App() {
  const { guestName, isPersonalized } = useGuestName();
  const [phase, setPhase] = useState<'cover' | 'opening' | 'open'>('cover');
  const [lowMotion] = useState<boolean>(() => isLowMotionDevice());
  const music = useMusic(invitation.music);

  useEffect(() => {
    const locked = phase !== 'open';
    document.body.classList.toggle('scroll-locked', locked);
    document.documentElement.classList.toggle('scroll-locked', locked);

    return () => {
      document.body.classList.remove('scroll-locked');
      document.documentElement.classList.remove('scroll-locked');
    };
  }, [phase]);

  useEffect(() => {
    document.documentElement.classList.toggle('low-motion', lowMotion);
    return () => {
      document.documentElement.classList.remove('low-motion');
    };
  }, [lowMotion]);

  const handleOpen = () => {
    if (phase !== 'cover') return;

    // Trigger audio synchronously inside user gesture for iOS Safari
    music.startOnUserGesture();

    if (lowMotion) {
      setPhase('open');
      window.scrollTo(0, 0);
      return;
    }

    setPhase('opening');
    window.setTimeout(() => {
      setPhase('open');
      window.scrollTo(0, 0);
    }, COVER_TRANSITION_MS);
  };

  return (
    <Frame>
      {phase !== 'cover' && <Detail />}
      {phase !== 'open' && (
        <div className="cover-overlay-shell">
          <Cover
            guestName={guestName}
            isPersonalized={isPersonalized}
            isClosing={phase === 'opening'}
            onOpen={handleOpen}
          />
        </div>
      )}
      <MusicPlayer
        visible={music.isAvailable}
        isAvailable={music.isAvailable}
        isPlaying={music.isPlaying}
        onToggle={music.toggle}
      />
    </Frame>
  );
}

export default App;
