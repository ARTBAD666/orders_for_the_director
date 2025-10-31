import { useState, useEffect } from 'react';

export const useElapsedTime = (createdAt: string) => {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [timeString, setTimeString] = useState('00:00');
  const [timeStatus, setTimeStatus] = useState<'normal' | 'warning' | 'danger' | 'critical'>('normal');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date().getTime();
      const created = new Date(createdAt).getTime();
      const elapsed = Math.floor((now - created) / 1000);
      
      setElapsedTime(elapsed);
      
      const minutes = Math.floor(elapsed / 60);
      const seconds = elapsed % 60;
      const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
      setTimeString(timeStr);

      // Определяем статус времени
      if (minutes >= 14) {
        setTimeStatus('critical');
      } else if (minutes >= 7) {
        setTimeStatus('danger');
      } else if (minutes >= 4) {
        setTimeStatus('warning');
      } else {
        setTimeStatus('normal');
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [createdAt]);

  return { elapsedTime, timeString, timeStatus };
};