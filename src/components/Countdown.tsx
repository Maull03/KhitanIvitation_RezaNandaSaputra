import { useCountdown } from '../hooks/useCountdown';
import './Countdown.css';

interface CountdownProps {
  targetISO: string;
}

export function Countdown({ targetISO }: CountdownProps) {
  const { days, hours, minutes, seconds, rawDays, isStarted } =
    useCountdown(targetISO);

  const items = [
    { value: days, label: 'Hari' },
    { value: hours, label: 'Jam' },
    { value: minutes, label: 'Menit' },
    { value: seconds, label: 'Detik' },
  ];

  return (
    <div className="countdown" role="timer">
      <span className="sr-only">
        {isStarted ? 'Acara sedang berlangsung' : `Menuju acara: ${rawDays} hari`}
      </span>
      {items.map((item) => (
        <div key={item.label} className="countdown-box">
          <span className="countdown-value">{item.value}</span>
          <span className="countdown-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
