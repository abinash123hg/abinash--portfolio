import React, { lazy, Suspense, useState, useEffect, useRef } from 'react';
import { DeviceProvider, useDevice } from './context/DeviceContext';
import { LandingDestination, LandingScreen } from './components/common/LandingScreen';
import { DesktopBackground } from './components/mac/system/DesktopBackground';
import { sound } from './utils/audioHaptics';
import { ErrorPage, getPathErrorStatus, PortfolioErrorBoundary } from './components/common/ErrorPage';
import { getOSState, setOSState, useOSStore } from './iphone/store/useOSStore';
import type { AppId } from './iphone/types';

const DesktopMenuBar = lazy(() => import('./components/desktop/DesktopMenuBar').then(module => ({ default: module.DesktopMenuBar })));
const DesktopDock = lazy(() => import('./components/desktop/DesktopDock').then(module => ({ default: module.DesktopDock })));
const DesktopWindowManager = lazy(() => import('./components/desktop/DesktopWindowManager').then(module => ({ default: module.DesktopWindowManager })));
const DesktopSpotlight = lazy(() => import('./components/desktop/DesktopSpotlight').then(module => ({ default: module.DesktopSpotlight })));
const DesktopIconsHome = lazy(() => import('./components/desktop/DesktopIconsHome').then(module => ({ default: module.DesktopIconsHome })));
const IPhoneView = lazy(() => import('./iphone/IPhoneView').then(module => ({ default: module.IPhoneView })));
const IPadView = lazy(() => import('./iphone/IPadView').then(module => ({ default: module.IPadView })));

interface HistoryState {
  portfolio?: 'system' | 'app';
  appId?: AppId;
}

/**
 * Keeps the browser's back/forward stack in step with the simulator, so the
 * Chrome back button walks app → Home → landing instead of dumping the
 * visitor straight out of the portfolio. Chrome cannot script the browser's
 * Home or tab-switcher buttons, so those reload the page at the landing
 * screen — this bridge only has to keep the in-page stack honest.
 */
const HistoryBridge: React.FC<{ inSystem: boolean; onEnter: (appId?: AppId) => void; onExit: () => void }> = ({ inSystem, onEnter, onExit }) => {
  const { activeApp } = useOSStore();
  const prevApp = useRef<string | null>(activeApp);
  const collapsing = useRef(false);
  const inSystemRef = useRef(inSystem);
  inSystemRef.current = inSystem;
  const callbacks = useRef({ onEnter, onExit });
  callbacks.current = { onEnter, onExit };

  const markerOf = () => (window.history.state as HistoryState | null)?.portfolio;

  useEffect(() => {
    if (!inSystem) {
      prevApp.current = null;
      return;
    }
    if (markerOf() !== 'system') {
      window.history.pushState({ portfolio: 'system' } satisfies HistoryState, '');
    }
    // Not read from the store: an app opened by the landing CTA still needs
    // its own history entry, so the next back press lands on Home.
    prevApp.current = null;
  }, [inSystem]);

  useEffect(() => {
    if (!inSystem) {
      prevApp.current = activeApp;
      return;
    }
    if (activeApp && !prevApp.current) {
      if (markerOf() !== 'app') {
        window.history.pushState({ portfolio: 'app', appId: activeApp } satisfies HistoryState, '');
      }
    } else if (!activeApp && prevApp.current && markerOf() === 'app') {
      // Closed from inside the simulator: drop the app entry so the next
      // system-back press goes Home → landing rather than doing nothing.
      window.history.back();
    }
    prevApp.current = activeApp;
  }, [activeApp, inSystem]);

  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      const marker = (event.state as HistoryState | null)?.portfolio;
      if (collapsing.current) {
        if (marker) return;
        collapsing.current = false;
        callbacks.current.onExit();
        return;
      }
      if (marker === 'system') {
        // Back from an app lands on the Home Screen.
        const active = getOSState().activeApp;
        prevApp.current = null;
        if (active) {
          setOSState({ activeApp: null, keyboardVisible: false, isAppSwitcherOpen: false, isControlCenterOpen: false });
        } else {
          callbacks.current.onEnter();
        }
        return;
      }
      if (marker === 'app') {
        // Forward from Home reopens the app that was left.
        if (!getOSState().activeApp) callbacks.current.onEnter((event.state as HistoryState)?.appId);
        return;
      }
      prevApp.current = null;
      callbacks.current.onExit();
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !inSystemRef.current) return;
      const state = getOSState();
      if (state.isAppSwitcherOpen) {
        setOSState({ isAppSwitcherOpen: false });
      } else if (state.isControlCenterOpen || state.isNotificationCenterOpen || state.isSpotlightOpen) {
        setOSState({ isControlCenterOpen: false, isNotificationCenterOpen: false, isSpotlightOpen: false });
      } else if (state.activeApp) {
        setOSState({ activeApp: null, keyboardVisible: false });
      } else {
        window.history.back();
      }
    };

    const onRestart = () => {
      const marker = markerOf();
      const steps = marker === 'app' ? 2 : marker === 'system' ? 1 : 0;
      if (!steps) {
        callbacks.current.onExit();
        return;
      }
      collapsing.current = true;
      callbacks.current.onExit();
      window.history.go(-steps);
    };

    window.addEventListener('popstate', onPop);
    window.addEventListener('keydown', onKey);
    window.addEventListener('ios_restart_to_landing', onRestart);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('ios_restart_to_landing', onRestart);
    };
  }, []);

  return null;
};

const PortfolioRoot: React.FC = () => {
  const { deviceMode, settings, resolvedTheme, openDesktopWindow } = useDevice();
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [isLandingLocked, setIsLandingLocked] = useState(true);
  const landingTransitionStarted = useRef(false);

  useEffect(() => {
    setOSState({theme: resolvedTheme});
    document.documentElement.classList.toggle('light', resolvedTheme === 'light');
    document.documentElement.classList.toggle('dark', resolvedTheme === 'dark');
    document.documentElement.style.colorScheme = resolvedTheme;
  }, [resolvedTheme]);

  const returnToLanding = React.useCallback(() => {
    setIsLandingLocked(true);
    landingTransitionStarted.current = false;
    try {
      setOSState({
        isLocked: true,
        activeApp: null,
        isAppSwitcherOpen: false,
        isControlCenterOpen: false,
        isNotificationCenterOpen: false,
        isSpotlightOpen: false
      });
    } catch {}
  }, []);

  const enterSystem = React.useCallback((appId?: AppId) => {
    landingTransitionStarted.current = true;
    setIsLandingLocked(false);
    try {
      setOSState({
        isLocked: false,
        activeApp: appId ?? null,
        isControlCenterOpen: false,
        isNotificationCenterOpen: false,
        isSpotlightOpen: false
      });
    } catch {}
  }, []);

  const handleLandingExplore = (destination: LandingDestination = 'home') => {
    if (landingTransitionStarted.current) return;
    const app =
      destination === 'work' ? 'about'
      : destination === 'expertise' ? 'skills'
      : destination === 'contact' ? 'mail'
      : destination === 'home' ? null
      : destination;

    if (deviceMode === 'desktop') {
      if (app) openDesktopWindow(app);
      enterSystem();
      return;
    }
    enterSystem((app ?? undefined) as AppId | undefined);
  };

  // Global Keyboard Shortcut (Cmd+K for Spotlight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.tap();
        setSpotlightOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Compute brightness factor (0.4 to 1.0) based on settings.brightness (0 to 100)
  const brightnessFactor = Math.max(0.4, (settings.brightness || 90) / 100);
  // A dimming layer is used instead of a full-screen CSS filter: `filter` forces
  // the whole tree through an offscreen buffer, which makes mobile scrolling
  // drop frames. Compositing black at (1 - brightness) is the same multiply.
  const dimAmount = Math.max(0, Math.min(0.6, 1 - brightnessFactor));

  return (
    <div 
      className={`fixed inset-0 w-full h-[100dvh] overflow-hidden select-none font-sans transition-colors duration-200 ${
        resolvedTheme === 'dark' ? 'dark bg-neutral-950 text-white' : 'light bg-neutral-100 text-neutral-900'
      } ${settings.reduceMotion ? 'mac-no-motion' : ''}`}
    >
      {/* Render View Based on Active Mode and Landing Lock State */}
      <Suspense fallback={<div className="fixed inset-0 bg-[#05080d]" aria-hidden="true" />}>
        {isLandingLocked ? (
          deviceMode === 'desktop' ? (
            <DesktopBackground>
              <LandingScreen onExplore={handleLandingExplore} showSystemHud={true} />
            </DesktopBackground>
          ) : (
            <div className="portfolio-scroll fixed inset-0 w-full h-full overflow-y-auto no-scrollbar">
              <LandingScreen onExplore={handleLandingExplore} showSystemHud={false} />
            </div>
          )
        ) : deviceMode === 'desktop' ? (
          <DesktopBackground>
            <div className="fixed inset-0 w-full h-full flex flex-col justify-between overflow-hidden portfolio-rising">
              <DesktopMenuBar onOpenSpotlight={() => setSpotlightOpen(true)} />
              <DesktopIconsHome />
              <DesktopWindowManager />
              <DesktopDock />
            </div>
          </DesktopBackground>
        ) : deviceMode === 'tablet' ? (
          <div className="fixed inset-0 w-full h-full flex items-center justify-center overflow-hidden bg-black md:bg-radial md:from-slate-900 md:via-neutral-950 md:to-black">
            <IPadView />
          </div>
        ) : (
          <div className="fixed inset-0 w-full h-full flex items-center justify-center overflow-hidden bg-black md:bg-radial md:from-slate-900 md:via-neutral-950 md:to-black">
            <IPhoneView />
          </div>
        )}

        {deviceMode === 'desktop' && !isLandingLocked && (
          <DesktopSpotlight isOpen={spotlightOpen} onClose={() => setSpotlightOpen(false)} />
        )}

      </Suspense>

      <HistoryBridge inSystem={!isLandingLocked} onEnter={enterSystem} onExit={returnToLanding} />

      {dimAmount > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-black"
          style={{ zIndex: 2147483647, opacity: dimAmount, transition: 'opacity 0.15s ease-out' }}
        />
      )}
    </div>
  );
};

export default function App() {
  const pathErrorStatus = getPathErrorStatus();
  if (pathErrorStatus) return <ErrorPage status={pathErrorStatus} />;

  return (
    <PortfolioErrorBoundary>
      <DeviceProvider>
        <PortfolioRoot />
      </DeviceProvider>
    </PortfolioErrorBoundary>
  );
}
