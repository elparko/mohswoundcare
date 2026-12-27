import { useEffect, useState } from 'react';
import { ClockIcon } from './Art';

const TWENTY_MINUTES = 20 * 60;

function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function BleedingTimer() {
  const [secondsLeft, setSecondsLeft] = useState(TWENTY_MINUTES);
  const [running, setRunning] = useState(false);
  const [round, setRound] = useState(1);
  const [announcement, setAnnouncement] = useState('');

  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          setAnnouncement(
            round === 1
              ? '20 minutes are up. Check the wound once. If it is still bleeding, start round 2.'
              : 'Round 2 is complete. If bleeding has not stopped, call your surgeon or 911.',
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, round]);

  const done = secondsLeft === 0;
  const elapsedPercent = Math.round(((TWENTY_MINUTES - secondsLeft) / TWENTY_MINUTES) * 100);

  const toggleRun = () => {
    if (done) {
      if (round === 1) {
        setRound(2);
        setSecondsLeft(TWENTY_MINUTES);
        setRunning(true);
        setAnnouncement('Started round 2 for 20 minutes. Keep pressing firmly.');
      } else {
        setRound(1);
        setSecondsLeft(TWENTY_MINUTES);
        setRunning(false);
        setAnnouncement('Timer reset to 20 minutes.');
      }
      return;
    }
    const next = !running;
    setRunning(next);
    setAnnouncement(next ? `Timer running for round ${round}. Keep pressing firmly.` : 'Timer paused.');
  };

  const reset = () => {
    setRunning(false);
    setRound(1);
    setSecondsLeft(TWENTY_MINUTES);
    setAnnouncement('Timer reset to 20 minutes.');
  };

  let guidance = 'Press firmly with clean gauze before you start. Do not lift to check while the clock runs.';
  if (running) {
    guidance = 'Keep pressing firmly right over the bleeding spot. Do not lift the gauze to check.';
  } else if (done && round === 1) {
    guidance =
      '20 minutes are up. Check once. If it is still bleeding, press firmly again and start Round 2 below.';
  } else if (done && round === 2) {
    guidance =
      "40 minutes have passed. If it is still bleeding, call your surgeon's office now, or call 911 / go to the ER.";
  }

  return (
    <section
      className={`bleeding-timer no-print${done ? ' done' : ''}`}
      aria-label="20-minute bleeding pressure timer"
    >
      <div className="timer-header">
        <p className="timer-title">
          <ClockIcon />
          20-minute pressure timer
        </p>
        <span className="timer-round">Round {round} of 2</span>
      </div>

      <div className="timer-readout-row">
        <div className="timer-clock" aria-label={`${Math.floor(secondsLeft / 60)} minutes ${secondsLeft % 60} seconds remaining`}>
          {formatTime(secondsLeft)}
        </div>
        <p className="timer-guidance">{guidance}</p>
      </div>

      <div className="timer-progress" aria-hidden="true">
        <div className="timer-progress-fill" style={{ width: `${elapsedPercent}%` }} />
      </div>

      <div className="timer-controls">
        <button type="button" className="button primary" onClick={toggleRun}>
          {done
            ? round === 1
              ? 'Start Round 2 (20 more minutes)'
              : 'Reset timer'
            : running
              ? 'Pause timer'
              : secondsLeft < TWENTY_MINUTES
                ? 'Resume timer'
                : 'Start 20-minute timer'}
        </button>
        {(running || secondsLeft < TWENTY_MINUTES || round > 1) && (
          <button type="button" className="button" onClick={reset}>
            Start over
          </button>
        )}
      </div>

      <p className="sr-only" aria-live="polite" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap' }}>
        {announcement}
      </p>
    </section>
  );
}
