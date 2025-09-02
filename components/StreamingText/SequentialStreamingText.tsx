'use client';

import { useState, useEffect } from 'react';
import { ANIMATION_SPEED } from '@/utils/constants';

interface SequentialStreamingTextProps {
  lines: string[];
  onComplete?: () => void;
  className?: string;
  speed?: number;
}

export const SequentialStreamingText: React.FC<SequentialStreamingTextProps> = ({
  lines,
  onComplete,
  className = '',
  speed = ANIMATION_SPEED,
}) => {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      onComplete?.();
      return;
    }

    const currentLine = lines[currentLineIndex];
    
    if (currentCharIndex <= currentLine.length) {
      const interval = setInterval(() => {
        if (currentCharIndex < currentLine.length) {
          setDisplayedLines(prev => {
            const newLines = [...prev];
            newLines[currentLineIndex] = currentLine.slice(0, currentCharIndex + 1);
            return newLines;
          });
          setCurrentCharIndex(prev => prev + 1);
        } else {
          clearInterval(interval);
          // Move to next line after a brief pause
          setTimeout(() => {
            setCurrentLineIndex(prev => prev + 1);
            setCurrentCharIndex(0);
          }, 200);
        }
      }, speed);

      return () => clearInterval(interval);
    }
  }, [lines, currentLineIndex, currentCharIndex, speed, onComplete]);

  // Initialize empty lines
  useEffect(() => {
    setDisplayedLines(new Array(lines.length).fill(''));
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
  }, [lines]);

  return (
    <div className={`text-green-600 ${className}`}>
      {displayedLines.map((line, index) => (
        <div key={index} className="mb-3">
          {line}
        </div>
      ))}
    </div>
  );
};