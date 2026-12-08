import './MusicPlayer.css';

interface MusicPlayerProps {
  visible: boolean;
  isAvailable: boolean;
  isPlaying: boolean;
  onToggle: () => void;
}

function SpeakerOnIcon() {
  return (
    <svg
      className="music-player-icon music-player-icon--playing"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function SpeakerMutedIcon() {
  return (
    <svg
      className="music-player-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" fill="currentColor" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

export function MusicPlayer({
  visible,
  isAvailable,
  isPlaying,
  onToggle,
}: MusicPlayerProps) {
  if (!visible || !isAvailable) {
    return null;
  }

  return (
    <button
      type="button"
      className={`music-player${isPlaying ? ' music-player--playing' : ''}`}
      onClick={onToggle}
      aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
      aria-pressed={isPlaying}
    >
      {isPlaying ? <SpeakerOnIcon /> : <SpeakerMutedIcon />}
    </button>
  );
}
