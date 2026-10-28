import React from 'react';
import { useOSStore } from '../../store/useOSStore';

interface HomeGesture {
  startY: number;
  startT: number;
  hold: number | null;
  opened: boolean;
}

const HOLD_ARM_DISTANCE = 46;
const HOLD_DELAY_MS = 160;

export const HomeIndicator: React.FC = () => {
  const { activeApp, closeApp, toggleAppSwitcher, isAppSwitcherOpen, theme } = useOSStore();
  const gesture = React.useRef<HomeGesture | null>(null);

  const isLight = theme === 'light' && !activeApp;

  const disarm = (g: HomeGesture | null) => {
    if (g?.hold) {
      window.clearTimeout(g.hold);
      g.hold = null;
    }
  };

  const openSwitcher = () => {
    const g = gesture.current;
    if (!g || g.opened) return;
    g.opened = true;
    disarm(g);
    if (!isAppSwitcherOpen) toggleAppSwitcher();
  };

  const handleDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    gesture.current = {
      startY: event.clientY,
      startT: performance.now(),
      hold: null,
      opened: false
    };
  };

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    if (!g || g.opened) return;
    const travelled = g.startY - event.clientY;
    if (travelled > HOLD_ARM_DISTANCE && !g.hold) {
      // Holding after the upward travel is what separates "go home" from
      // "open the App Switcher" — exactly the iOS 18 home-bar behaviour.
      g.hold = window.setTimeout(openSwitcher, HOLD_DELAY_MS);
    } else if (travelled < 18) {
      disarm(g);
    }
  };

  const handleUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const g = gesture.current;
    gesture.current = null;
    if (!g) return;
    const wasOpen = g.opened;
    disarm(g);
    if (wasOpen) return;

    const travelled = g.startY - event.clientY;
    const elapsed = performance.now() - g.startT;

    if (isAppSwitcherOpen) {
      // Swiping up from the switcher lands on the Home Screen.
      if (activeApp) closeApp();
      else toggleAppSwitcher();
      return;
    }

    if (travelled > 60) {
      if (activeApp) closeApp();
      else toggleAppSwitcher();
      return;
    }

    if (Math.abs(travelled) < 10 && elapsed < 420 && activeApp) {
      closeApp();
    }
  };

  const handleCancel = () => {
    disarm(gesture.current);
    gesture.current = null;
  };

  return (
    <div
      className="absolute bottom-0 inset-x-0 z-[110] h-[30px] flex items-end justify-center pb-[8px] cursor-pointer pointer-events-auto select-none"
      style={{ touchAction: 'none' }}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={handleCancel}
      title="Swipe up for Home · Swipe up and hold for App Switcher"
      aria-label="Home indicator"
      data-testid="home-indicator"
    >
      <div
        className={`w-[139px] h-[5px] rounded-full transition-colors duration-200 ${
          isLight ? 'bg-zinc-900/80' : 'bg-white/85'
        }`}
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.28)' }}
      />
    </div>
  );
};
