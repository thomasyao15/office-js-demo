'use client';

import { useState, useEffect } from 'react';
import { ANIMATION_SPEED } from '@/utils/constants';

interface StreamingTextProps {
  text: string;
  onComplete?: () => void;
  className?: string;
  speed?: number;
}

export const StreamingText: React.FC<StreamingTextProps> = ({
  text,
  onComplete,
  className = '',
  speed = ANIMATION_SPEED,
}) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let currentIndex = 0;
    setDisplayedText('');

    const interval = setInterval(() => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        clearInterval(interval);
        onComplete?.();
      }
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, onComplete]);

  return (
    <span className={`text-green-600 ${className}`}>
      {displayedText}
    </span>
  );
};