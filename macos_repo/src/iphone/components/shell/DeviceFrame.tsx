import React from 'react';
import { useOSStore } from '../../store/useOSStore';
import { StatusBar } from './StatusBar';
import { DynamicIsland } from './DynamicIsland';
import { LockScreen } from './LockScreen';
import { ControlCenter } from './ControlCenter';
import { AppSwitcher } from './AppSwitcher';
import { Spotlight } from './Spotlight';
import { HomeIndicator } from './HomeIndicator';
import { IOSKeyboard } from './IOSKeyboard';
import { HomeScreen } from './HomeScreen';
import { NotificationCenter } from '../notifications/NotificationCenter';
import { NotificationBanner } from '../notifications/NotificationBanner';
import { ToastBanner } from './ToastBanner';
import { FolderModal } from './FolderModal';
import { WidgetGallery } from '../widgets/WidgetGallery';
import { getWallpaperById } from '../../data/wallpapers';

interface DeviceFrameProps {
  children: React.ReactNode;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ children }) => {
  const {
    isLocked,
    toggleLock,
    brightness,
    activeApp,
    wallpaperId,
    perspectiveZoom
  } = useOSStore();

  const viewportRef = React.useRef<HTMLDivElement | null>(null);

  // The device viewport clips its content with overflow-hidden, but such an
  // element is still a scroll container. Any inner scrollIntoView()/focus()
  // could therefore scroll it and shift the whole iOS UI (broken home screen
  // layout after using an app). Keep it pinned to the origin.
  React.useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const reset = () => {
      if (el.scrollTop !== 0) el.scrollTop = 0;
      if (el.scrollLeft !== 0) el.scrollLeft = 0;
    };
    reset();
    const raf = requestAnimationFrame(reset);
    const timer = window.setTimeout(reset, 450);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [activeApp, isLocked]);

  const wallpaper = getWallpaperById(wallpaperId);

  return (
    <div className="iphone-shell relative h-[100dvh] min-h-0 w-full flex items-center justify-center p-0 sm:p-4 md:p-6 bg-neutral-950 font-sans antialiased overflow-hidden">
      <div className="absolute inset-0 bg-radial from-neutral-900 via-black to-black opacity-90 pointer-events-none" />

      <div className="iphone-frame relative w-full max-w-[430px] h-[100dvh] min-h-0 sm:h-[860px] sm:max-h-[96dvh] sm:rounded-[54px] bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 p-0 sm:p-[3px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.15)] flex flex-col overflow-hidden">
        <div
          onClick={() => toggleLock()}
          className="hidden sm:block absolute -right-[6px] top-32 w-[3px] h-14 bg-zinc-600 rounded-r-md cursor-pointer hover:bg-zinc-500 transition-colors"
          title="Side Button (Lock / Power)"
        />
        <div className="hidden sm:block absolute -left-[6px] top-24 w-[3px] h-8 bg-zinc-600 rounded-l-md" title="Action Button" />
        <div className="hidden sm:block absolute -left-[6px] top-36 w-[3px] h-12 bg-zinc-600 rounded-l-md" title="Volume Up" />
        <div className="hidden sm:block absolute -left-[6px] top-52 w-[3px] h-12 bg-zinc-600 rounded-l-md" title="Volume Down" />

        <div
          ref={viewportRef}
          className="ios-device-viewport relative flex-1 min-h-0 w-full sm:rounded-[50px] overflow-hidden flex flex-col bg-black text-white"
          style={{ touchAction: 'pan-y' }}
        >
          {/* Wallpaper sits on its own layer so home-screen paging can slide it
              with parallax (--ios-home-parallax) without touching the 700ms
              wallpaper cross-fade on the inner element. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{ transform: 'translate3d(var(--ios-home-parallax, 0px), 0, 0)' }}
          >
            <div
              className={`absolute inset-0 transition-all duration-700 ${wallpaper.className} ${
                perspectiveZoom ? 'scale-105' : 'scale-100'
              }`}
              style={{ background: wallpaper.thumbnailStyle }}
            />
          </div>

          {/* Home / app content — below status bar. The Home Screen stays
              mounted under the app windows: they cache against it, so tearing
              it down on every close would also throw away the cached windows. */}
          <div className="relative z-10 flex-1 min-h-0 w-full overflow-hidden flex flex-col">
            <HomeScreen />
            {children}
          </div>

          {/* Status bar ABOVE content so time + battery are never overlapped */}
          <StatusBar />

          {/* The island lives outside the status bar's stacking context: the
              Notification/Control Center drag hotspots (z 124/125) sit over the
              entire top strip, so a nested island would never receive taps. */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[5px] z-[126] pointer-events-auto">
            <DynamicIsland />
          </div>

          {isLocked && <LockScreen />}
          <NotificationCenter />
          <NotificationBanner />
          <ToastBanner />
          <ControlCenter />
          <AppSwitcher />
          <Spotlight />
          <FolderModal />
          <WidgetGallery />
          <IOSKeyboard />
          <HomeIndicator />

          {/* Screen brightness. A CSS `filter` on the viewport would push the
              whole tree through an offscreen buffer every frame and make the
              app-open spring stutter, so dim with a composited black layer. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-[200] pointer-events-none bg-black"
            style={{ opacity: Math.min(0.92, Math.max(0, 1 - brightness / 100)), transition: 'opacity 120ms linear' }}
          />
        </div>
      </div>
    </div>
  );
};
