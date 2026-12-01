import { useCallback, useEffect, useRef, useState } from 'react';
import './MacOSWelcomeScreen.css';
import welcomeImage from '../../../assets/macos-welcome-landscape.jpg';

interface MacOSWelcomeScreenProps {
  onEnter: () => void;
}

export function MacOSWelcomeScreen({ onEnter }: MacOSWelcomeScreenProps) {
  const [isLeaving, setIsLeaving] = useState(false);
  const isLeavingRef = useRef(false);
  const leaveTimerRef = useRef<number | null>(null);

  const enterDesktop = useCallback(() => {
    if (isLeavingRef.current) return;
    isLeavingRef.current = true;
    setIsLeaving(true);
    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 50 : 360;
    leaveTimerRef.current = window.setTimeout(() => {
      leaveTimerRef.current = null;
      onEnter();
    }, delay);
  }, [onEnter]);

  useEffect(() => {
    const autoEnterTimer = window.setTimeout(enterDesktop, 2200);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      enterDesktop();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      window.clearTimeout(autoEnterTimer);
      if (leaveTimerRef.current !== null) window.clearTimeout(leaveTimerRef.current);
    };
  }, [enterDesktop]);

  return (
    <main className={`macos-welcome${isLeaving ? ' macos-welcome--leaving' : ''}`}>
      <img
        className="macos-welcome__image"
        src={welcomeImage}
        alt=""
        aria-hidden="true"
      />

      <div className="macos-welcome__copy">
        <p className="macos-welcome__eyebrow">ABINASH SWAIN <span aria-hidden="true">·</span> AI/ML DEVELOPER</p>
        <h1>Welcome</h1>
        <p className="macos-welcome__tagline">Building practical AI systems from data to intelligent decisions.</p>
      </div>

      <button
        className="macos-welcome__start"
        type="button"
        onClick={enterDesktop}
      >
        Get Started
      </button>
    </main>
  );
}
