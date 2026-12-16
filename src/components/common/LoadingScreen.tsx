import React, { useEffect, useState } from 'react';
import { Logo } from './Logo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const MESSAGES = [
  'Initializing manufacturing environment...',
  'Preparing production records...',
  'Synchronizing quality modules...',
  'Loading laboratory workspace...',
  'Preparing your dashboard...',
];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + 4;
      });
    }, 55);

    const msgTimer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    }, 420);

    const doneTimer = setTimeout(() => {
      setFadingOut(true);
      setTimeout(onComplete, 350);
    }, 1750);

    return () => {
      clearInterval(progressTimer);
      clearInterval(msgTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F5F7F5] transition-opacity duration-300 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle scientific grid background */}
      <div
        className="absolute inset-0 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #DDE9E2 1px, transparent 1px), linear-gradient(to bottom, #DDE9E2 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-md w-full animate-page-enter">
        <Logo size="lg" className="mb-4" />
        <p className="text-sm font-medium text-[#54796E] tracking-wide mb-8">
          Precision in Production. Confidence in Quality.
        </p>

        {/* Thin animated loading indicator */}
        <div className="w-64 h-1 bg-[#DDE9E2] rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#315F55] rounded-full transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-xs text-[#718079] h-4 transition-opacity duration-200">
          {MESSAGES[msgIndex]}
        </p>
      </div>
    </div>
  );
};
