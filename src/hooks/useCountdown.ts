import { useEffect, useState } from 'react';

export interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  rawDays: number;
  isStarted: boolean;
}

function computeCountdown(targetMs: number): CountdownState {
  const diff = Math.max(0, targetMs - Date.now());

  if (diff === 0) {
    return {
      days: '0',
      hours: '00',
      minutes: '00',
      seconds: '00',
      rawDays: 0,
      isStarted: true,
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const rawDays = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days: String(rawDays),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    rawDays,
    isStarted: false,
  };
}

export function useCountdown(targetISO: string): CountdownState {
  const targetMs = Date.parse(targetISO);
  const [state, setState] = useState<CountdownState>(() => computeCountdown(targetMs));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setState(computeCountdown(targetMs));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [targetMs]);

  return state;
}
