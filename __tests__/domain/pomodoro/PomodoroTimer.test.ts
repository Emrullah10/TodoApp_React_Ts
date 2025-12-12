import { PomodoroTimer, TimerStatus } from '../../../src/modules/pomodoro/domain/PomodoroTimer';

describe('PomodoroTimer Entity', () => {
  it('should create a new timer in Idle state', () => {
    const timer = PomodoroTimer.create({ workDurationMinutes: 25 });
    expect(timer.status).toBe(TimerStatus.IDLE);
    expect(timer.remainingSeconds).toBe(25 * 60);
  });

  it('should start timer', () => {
    const timer = PomodoroTimer.create({ workDurationMinutes: 25 });
    timer.start();
    expect(timer.status).toBe(TimerStatus.RUNNING);
  });

  it('should tick and reduce remaining time', () => {
    const timer = PomodoroTimer.create({ workDurationMinutes: 25 });
    timer.start();
    timer.tick();
    expect(timer.remainingSeconds).toBe(25 * 60 - 1);
  });

  it('should complete when time reaches 0', () => {
    const timer = PomodoroTimer.create({ workDurationMinutes: 0.1 }); // Short duration
    timer.start();
    // Simulate ticks
    while (timer.remainingSeconds > 0) {
      timer.tick();
    }
    expect(timer.status).toBe(TimerStatus.COMPLETED);
  });

  it('should pause and resume', () => {
    const timer = PomodoroTimer.create({ workDurationMinutes: 25 });
    timer.start();
    timer.pause();
    expect(timer.status).toBe(TimerStatus.PAUSED);
    timer.start(); // Resume
    expect(timer.status).toBe(TimerStatus.RUNNING);
  });
});
