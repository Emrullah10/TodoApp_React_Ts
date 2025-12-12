import { useCallback, useEffect, useRef, useState } from 'react';
import { PomodoroTimer, TimerStatus } from '../../domain/PomodoroTimer';

export const usePomodoroController = () => {
  // We keep the domain entity in a ref to persist across renders without triggering them
  // But we sync its properties to state to trigger UI updates
  const timerRef = useRef<PomodoroTimer>(PomodoroTimer.create({ workDurationMinutes: 25 }));

  const [remainingSeconds, setRemainingSeconds] = useState(timerRef.current.remainingSeconds);
  const [status, setStatus] = useState<TimerStatus>(timerRef.current.status);
  const [totalDuration] = useState(timerRef.current.totalDurationSeconds);

  const tick = useCallback(() => {
    timerRef.current.tick();
    setRemainingSeconds(timerRef.current.remainingSeconds);
    setStatus(timerRef.current.status);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | null = null;
    if (status === TimerStatus.RUNNING) {
      interval = setInterval(tick, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [status, tick]);

  const start = () => {
    timerRef.current.start();
    setStatus(timerRef.current.status);
  };

  const pause = () => {
    timerRef.current.pause();
    setStatus(timerRef.current.status);
  };

  const stop = () => {
    timerRef.current.stop();
    setRemainingSeconds(timerRef.current.remainingSeconds);
    setStatus(timerRef.current.status);
  };

  return {
    remainingSeconds,
    totalDuration,
    status,
    start,
    pause,
    stop,
    // Helper for formatting
    formattedTime: formatTime(remainingSeconds)
  };
};

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}
