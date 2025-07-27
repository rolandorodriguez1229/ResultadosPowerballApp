"use client";

import { useState, useEffect } from 'react';

interface CountdownProps {
  date: string;
}

export function Countdown({ date }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const targetDate = new Date(date).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [date, isMounted]);

  if (!isMounted) {
    return null;
  }

  const TimeValue = ({ value, unit }: { value: number; unit: string }) => (
    <div className="flex flex-col items-center">
        <span className="text-2xl font-bold">{String(value).padStart(2, '0')}</span>
        <span className="text-xs uppercase text-muted-foreground">{unit}</span>
    </div>
  );

  return (
    <div className="flex justify-center space-x-4 my-2">
      <TimeValue value={timeLeft.days} unit="Días" />
      <TimeValue value={timeLeft.hours} unit="Hrs" />
      <TimeValue value={timeLeft.minutes} unit="Min" />
      <TimeValue value={timeLeft.seconds} unit="Seg" />
    </div>
  );
}
