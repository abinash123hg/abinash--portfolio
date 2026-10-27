import React, { useState } from 'react';
import { useOSStore } from '../../store/useOSStore';

export const HomeIndicator: React.FC = () => {
  const { activeApp, closeApp, toggleAppSwitcher, theme } = useOSStore();
  const [touchStart, setTouchStart] = useState<number | null>(null);

  const isLight = theme === 'light' && !activeApp;

  return (
    <div
      className="absolute bottom-0 inset-x-0 z-[110] h-[30px] flex items-end justify-center pb-[8px] cursor-pointer pointer-events-auto"
      onClick={() => {
        if (activeApp) {
          closeApp();
        } else {
          toggleAppSwitcher();
        }
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        toggleAppSwitcher();
      }}
      onTouchStart={(e) => setTouchStart(e.touches[0].clientY)}
      onTouchEnd={(e) => {
        if (touchStart !== null) {
          const touchEnd = e.changedTouches[0].clientY;
          const diff = touchStart - touchEnd;
          if (diff > 40) {
            // Swiped up
            if (diff > 90) {
              toggleAppSwitcher();
            } else {
              closeApp();
            }
          }
          setTouchStart(null);
        }
      }}
      title="Tap for Home • Right-click or swipe for App Switcher"
    >
      <div
        className={`w-[139px] h-[5px] rounded-full transition-colors duration-200 ${
          isLight ? 'bg-zinc-900/80 hover:bg-zinc-900' : 'bg-white/85 hover:bg-white'
        }`}
        style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.28)' }}
      />
    </div>
  );
};
