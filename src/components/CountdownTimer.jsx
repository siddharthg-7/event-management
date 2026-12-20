import { useEffect, useState } from 'react';
import { Clock } from 'lucide-react';
import { parseEventDateTime } from '../services/storage';

function computeRemaining(targetDate) {
  if (!targetDate) return null;
  const diff = targetDate.getTime() - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { expired: false, days, hours, minutes, seconds };
}

function CountdownTimer({ date, time, compact = false }) {
  const [remaining, setRemaining] = useState(() =>
    computeRemaining(parseEventDateTime(date, time))
  );

  useEffect(() => {
    const target = parseEventDateTime(date, time);
    setRemaining(computeRemaining(target));

    const timer = setInterval(() => {
      setRemaining(computeRemaining(target));
    }, 1000);

    return () => clearInterval(timer);
  }, [date, time]);

  if (!remaining) return null;

  if (remaining.expired) {
    return (
      <span className="countdown-badge countdown-expired">
        <Clock size={13} /> Event Started / Passed
      </span>
    );
  }

  const pad = (n) => String(n).padStart(2, '0');

  return (
    <span className="countdown-badge" aria-live="off">
      <Clock size={13} />{' '}
      {compact
        ? `${remaining.days}d ${pad(remaining.hours)}h ${pad(remaining.minutes)}m ${pad(remaining.seconds)}s`
        : `Starts in ${remaining.days}d ${pad(remaining.hours)}h ${pad(remaining.minutes)}m ${pad(remaining.seconds)}s`}
    </span>
  );
}

export default CountdownTimer;
