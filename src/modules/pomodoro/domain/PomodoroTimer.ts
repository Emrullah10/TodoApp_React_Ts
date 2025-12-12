export enum TimerStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PAUSED = 'PAUSED',
  COMPLETED = 'COMPLETED',
}

interface PomodoroProps {
  workDurationMinutes: number;
}

export class PomodoroTimer {
  public status: TimerStatus;
  public remainingSeconds: number;
  public readonly totalDurationSeconds: number;

  private constructor(props: { workDurationMinutes: number }) {
    this.totalDurationSeconds = props.workDurationMinutes * 60;
    this.remainingSeconds = this.totalDurationSeconds;
    this.status = TimerStatus.IDLE;
  }

  public static create(props: PomodoroProps): PomodoroTimer {
    return new PomodoroTimer(props);
  }

  public start(): void {
    if (this.status === TimerStatus.IDLE || this.status === TimerStatus.PAUSED) {
      this.status = TimerStatus.RUNNING;
    }
  }

  public pause(): void {
    if (this.status === TimerStatus.RUNNING) {
      this.status = TimerStatus.PAUSED;
    }
  }

  public stop(): void {
    this.status = TimerStatus.IDLE;
    this.remainingSeconds = this.totalDurationSeconds;
  }

  public tick(): void {
    if (this.status !== TimerStatus.RUNNING) return;

    if (this.remainingSeconds > 0) {
      this.remainingSeconds--;
    }

    if (this.remainingSeconds <= 0) {
      this.status = TimerStatus.COMPLETED;
    }
  }
}
