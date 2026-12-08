import { useCallback, useEffect, useRef, useState } from 'react';

export interface MusicConfig {
  src: string;
  volume: number;
  loop: boolean;
  startAt?: number;
}

export interface UseMusicResult {
  isAvailable: boolean;
  isPlaying: boolean;
  startOnUserGesture: () => void;
  toggle: () => void;
}

export function useMusic(config: MusicConfig): UseMusicResult {
  const hasSrc = Boolean(config.src && config.src.trim());
  const startAt = Math.max(0, config.startAt ?? 0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const wasPlayingBeforeHideRef = useRef(false);
  const userPausedRef = useRef(false);
  const hasSeekedInitialRef = useRef(false);

  const [isAvailable, setIsAvailable] = useState(hasSrc);
  const [isPlaying, setIsPlaying] = useState(false);

  const applyInitialSeek = useCallback(
    (audio: HTMLAudioElement) => {
      if (hasSeekedInitialRef.current || startAt <= 0 || audio.readyState < 1) {
        return;
      }
      const target =
        Number.isFinite(audio.duration) && audio.duration > 0
          ? Math.min(startAt, Math.max(0, audio.duration - 0.1))
          : startAt;
      try {
        audio.currentTime = target;
        hasSeekedInitialRef.current = true;
      } catch {
        // Ignore if browser rejects seek before media is ready; loadedmetadata/play will retry
      }
    },
    [startAt]
  );

  const ensureAudio = useCallback((): HTMLAudioElement | null => {
    if (!hasSrc || typeof Audio === 'undefined') return null;

    if (!audioRef.current) {
      const audio = new Audio();
      audio.preload = 'auto';
      audio.loop = config.loop;
      audio.volume = config.volume;
      audio.src = config.src;

      audio.addEventListener('loadedmetadata', () => {
        applyInitialSeek(audio);
      });

      audio.addEventListener('play', () => {
        applyInitialSeek(audio);
        setIsPlaying(true);
      });

      audio.addEventListener('pause', () => {
        setIsPlaying(false);
      });

      audio.addEventListener('error', () => {
        setIsPlaying(false);
        setIsAvailable(false);
      });

      audioRef.current = audio;
    }

    return audioRef.current;
  }, [applyInitialSeek, config.loop, config.src, config.volume, hasSrc]);

  const tryPlay = useCallback(
    (onSuccess?: () => void): void => {
      if (!hasSrc || userPausedRef.current) return;
      const audio = ensureAudio();
      if (!audio) return;

      if (!audio.paused) {
        onSuccess?.();
        return;
      }

      applyInitialSeek(audio);

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            onSuccess?.();
          })
          .catch(() => {
            setIsPlaying(false);
            if (audio.error) {
              setIsAvailable(false);
            }
          });
      }
    },
    [applyInitialSeek, ensureAudio, hasSrc]
  );

  const startOnUserGesture = useCallback(() => {
    userPausedRef.current = false;
    tryPlay();
  }, [tryPlay]);

  const toggle = useCallback(() => {
    if (!isAvailable) return;
    const audio = ensureAudio();
    if (!audio) return;

    if (audio.paused) {
      userPausedRef.current = false;
      applyInitialSeek(audio);
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false);
          if (audio.error) {
            setIsAvailable(false);
          }
        });
      }
    } else {
      userPausedRef.current = true;
      audio.pause();
    }
  }, [applyInitialSeek, ensureAudio, isAvailable]);

  // Attempt autoplay on load; if browser blocks unmuted autoplay, keep
  // valid user-activation listeners active until playback actually succeeds.
  useEffect(() => {
    if (!hasSrc) return;

    const unlockEvents: Array<keyof WindowEventMap> = [
      'click',
      'touchend',
      'keydown',
    ];

    const cleanupListeners = () => {
      for (const evt of unlockEvents) {
        window.removeEventListener(evt, onFirstGesture, true);
      }
    };

    const onFirstGesture = () => {
      if (userPausedRef.current) {
        cleanupListeners();
        return;
      }
      tryPlay(cleanupListeners);
    };

    tryPlay(cleanupListeners);

    for (const evt of unlockEvents) {
      window.addEventListener(evt, onFirstGesture, {
        capture: true,
        passive: true,
      });
    }

    return cleanupListeners;
  }, [hasSrc, tryPlay]);

  useEffect(() => {
    const onVisibilityChange = () => {
      const audio = audioRef.current;
      if (!audio) return;

      if (document.visibilityState === 'hidden') {
        wasPlayingBeforeHideRef.current = !audio.paused;
        if (!audio.paused) {
          audio.pause();
        }
      } else if (
        document.visibilityState === 'visible' &&
        wasPlayingBeforeHideRef.current &&
        isAvailable &&
        !userPausedRef.current
      ) {
        wasPlayingBeforeHideRef.current = false;
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            setIsPlaying(false);
          });
        }
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [isAvailable]);

  useEffect(() => {
    return () => {
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = '';
        audioRef.current = null;
      }
    };
  }, []);

  return {
    isAvailable,
    isPlaying,
    startOnUserGesture,
    toggle,
  };
}
