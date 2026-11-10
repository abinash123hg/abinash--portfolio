import React, { memo, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useDevice, layerForIndex } from '../../context/DeviceContext';
import { WindowState } from '../../types';
import { AboutApp } from '../apps/AboutApp';
import { ProjectsApp } from '../apps/ProjectsApp';
import { SkillsApp } from '../apps/SkillsApp';
import { CertificatesApp } from '../apps/CertificatesApp';
import { SafariApp } from '../apps/SafariApp';
import { PhotosApp } from '../apps/PhotosApp';
import { MailApp } from '../apps/MailApp';
import { TerminalApp } from '../apps/TerminalApp';
import { AiAssistantApp } from '../apps/AiAssistantApp';
import { CameraApp } from '../apps/CameraApp';
import { GamesApp } from '../apps/GamesApp';
import { SettingsApp } from '../apps/SettingsApp';
import { RecruiterBriefApp } from '../apps/RecruiterBriefApp';
import { HRPolitelyApp } from '../apps/HRPolitelyApp';
import { ExperienceApp } from '../apps/ExperienceApp';
import { EducationApp } from '../apps/EducationApp';
import { CalendarApp } from '../apps/CalendarApp';
import { NotesApp } from '../apps/NotesApp';
import { QuizApp } from '../apps/QuizApp';
import { FavoritesApp } from '../apps/FavoritesApp';
import { VideoPlayerApp } from '../apps/VideoPlayerApp';
import { TrashApp } from '../apps/TrashApp';
import { MusicApp } from '../apps/MusicApp';
import { FinderWindow } from '../mac/system/FinderWindow';
import { sound } from '../../utils/audioHaptics';
import { prefersReducedMotion } from '../../iphone/utils/motion';

const MIN_W = 320;
const MIN_H = 220;
// A dragged window can leave the canvas, but this much titlebar always stays grabbable.
const HEADER_KEEP = 120;
const FOOTER_KEEP = 40;

type ResizeEdge = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

interface Rect { x: number; y: number; w: number; h: number }

interface Gesture {
  appId: string;
  edge: 'move' | ResizeEdge;
  pointerId: number;
  origin: { x: number; y: number };
  start: Rect;
  canvas: { w: number; h: number };
  current: Rect;
  raf: number;
  pending: { x: number; y: number } | null;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), Math.max(lo, hi));

const EDGE_CURSOR: Record<ResizeEdge, string> = {
  n: 'ns-resize', s: 'ns-resize', e: 'ew-resize', w: 'ew-resize',
  ne: 'nesw-resize', sw: 'nesw-resize', nw: 'nwse-resize', se: 'nwse-resize'
};

const HANDLES: Array<{ edge: ResizeEdge; cls: string }> = [
  { edge: 'n', cls: 'top-0 left-3 right-3 h-1.5 cursor-ns-resize' },
  { edge: 's', cls: 'bottom-0 left-3 right-3 h-1.5 cursor-ns-resize' },
  { edge: 'e', cls: 'right-0 top-3 bottom-3 w-1.5 cursor-ew-resize' },
  { edge: 'w', cls: 'left-0 top-3 bottom-3 w-1.5 cursor-ew-resize' },
  { edge: 'nw', cls: 'top-0 left-0 w-3.5 h-3.5 cursor-nwse-resize z-10' },
  { edge: 'ne', cls: 'top-0 right-0 w-3.5 h-3.5 cursor-nesw-resize z-10' },
  { edge: 'sw', cls: 'bottom-0 left-0 w-3.5 h-3.5 cursor-nesw-resize z-10' },
  { edge: 'se', cls: 'bottom-0 right-0 w-3.5 h-3.5 cursor-nwse-resize z-10' }
];

// Content is memoised so promoting one window in the z-order never re-renders the others.
const WindowContent: React.FC<{
  id: string;
  mailComposeRequested: boolean;
  onInitialComposeHandled: () => void;
}> = memo(({ id, mailComposeRequested, onInitialComposeHandled }) => {
  switch (id) {
    case 'about': return <AboutApp />;
    case 'projects': return <ProjectsApp />;
    case 'skills': return <SkillsApp />;
    case 'certificates': return <CertificatesApp />;
    case 'safari': return <SafariApp />;
    case 'photos': return <PhotosApp />;
    case 'mail': return <MailApp initialCompose={mailComposeRequested} onInitialComposeHandled={onInitialComposeHandled} />;
    case 'terminal': return <TerminalApp />;
    case 'ai': return <AiAssistantApp />;
    case 'camera': return <CameraApp />;
    case 'games': return <GamesApp />;
    case 'settings': return <SettingsApp />;
    case 'recruiter': return <RecruiterBriefApp />;
    case 'hrpolitely': return <HRPolitelyApp />;
    case 'experience': return <ExperienceApp />;
    case 'education': return <EducationApp />;
    case 'calendar': return <CalendarApp />;
    case 'notes': return <NotesApp />;
    case 'quiz': return <QuizApp />;
    case 'favorites': return <FavoritesApp />;
    case 'videos':
    case 'videoplayer': return <VideoPlayerApp />;
    case 'trash': return <TrashApp />;
    case 'music': return <MusicApp />;
    case 'finder': return <FinderWindow />;
    default: return <AboutApp />;
  }
});
WindowContent.displayName = 'WindowContent';

export const DesktopWindowManager: React.FC = () => {
  const {
    windows,
    zOrder,
    closeDesktopWindow,
    minimizeDesktopWindow,
    maximizeDesktopWindow,
    focusDesktopWindow,
    updateWindowPosition,
    updateWindowSize,
    activeDesktopWindowId,
    mailComposeRequested,
    settings,
    clearMailComposeRequest
  } = useDevice();

  const canvasRef = useRef<HTMLDivElement>(null);
  // Maximized geometry is written in px: left/top/width/height only interpolate between like
  // units, so a '100%' box against a px box would make Zoom snap instead of animate.
  const [canvasBox, setCanvasBox] = useState({ w: 0, h: 0 });
  // frameRefs: layer translated during a gesture. geomRefs: layer holding committed geometry.
  const frameRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const geomRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const gestureRef = useRef<Gesture | null>(null);
  // Exit animations are resolved while the frame is still on screen, so the minimize path can
  // measure the live window and its Dock tile instead of remembering a click-time snapshot.
  const windowsRef = useRef(windows);
  windowsRef.current = windows;
  // Exit resolvers run against the element rendered before the window left the tree, so motion
  // preferences have to be read through a ref to be current at animation time.
  const settingsRef = useRef(settings);
  settingsRef.current = settings;

  const motionOff = () => settingsRef.current.reduceMotion || prefersReducedMotion();

  const minimizeVector = (appId: string) => {
    if (motionOff() || !windowsRef.current[appId]?.isMinimized) return null;
    const geom = geomRefs.current[appId];
    const tile = document.querySelector<HTMLElement>(`[data-dock-app-id="${appId}"]`);
    if (!geom || !tile) return null;
    const g = geom.getBoundingClientRect();
    const t = tile.getBoundingClientRect();
    return {
      dx: t.left + t.width / 2 - (g.left + g.width / 2),
      dy: t.top + t.height / 2 - (g.top + g.height / 2)
    };
  };

  // Runs inside requestAnimationFrame: touches DOM styles only, never React state.
  const flush = () => {
    const g = gestureRef.current;
    if (!g) return;
    g.raf = 0;
    const p = g.pending;
    if (!p) return;
    g.pending = null;

    const dx = p.x - g.origin.x;
    const dy = p.y - g.origin.y;

    if (g.edge === 'move') {
      const x = clamp(g.start.x + dx, -(g.start.w - HEADER_KEEP), g.canvas.w - HEADER_KEEP);
      const y = clamp(g.start.y + dy, 0, g.canvas.h - FOOTER_KEEP);
      g.current = { ...g.current, x, y };
      const el = frameRefs.current[g.appId];
      if (el) el.style.transform = `translate3d(${x - g.start.x}px, ${y - g.start.y}px, 0)`;
      return;
    }

    let { x, y, w, h } = g.start;
    if (g.edge === 'w' || g.edge === 'nw' || g.edge === 'sw') {
      const right = g.start.x + g.start.w;
      x = clamp(g.start.x + dx, 0, right - MIN_W);
      w = right - x;
    } else if (g.edge === 'e' || g.edge === 'ne' || g.edge === 'se') {
      w = clamp(g.start.w + dx, MIN_W, g.canvas.w - g.start.x);
    }
    if (g.edge === 'n' || g.edge === 'nw' || g.edge === 'ne') {
      const bottom = g.start.y + g.start.h;
      y = clamp(g.start.y + dy, 0, bottom - MIN_H);
      h = bottom - y;
    } else if (g.edge === 's' || g.edge === 'sw' || g.edge === 'se') {
      h = clamp(g.start.h + dy, MIN_H, g.canvas.h - g.start.y);
    }
    g.current = { x, y, w, h };
    const el = geomRefs.current[g.appId];
    if (el) {
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
    }
  };

  const schedule = (x: number, y: number) => {
    const g = gestureRef.current;
    if (!g) return;
    g.pending = { x, y };
    if (!g.raf) g.raf = requestAnimationFrame(flush);
  };

  const begin = (appId: string, edge: 'move' | ResizeEdge, e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    const geom = geomRefs.current[appId];
    const win = windows[appId];
    if (!canvas || !geom || !win || win.isMaximized || gestureRef.current) return;

    const cRect = canvas.getBoundingClientRect();
    const start: Rect = { x: win.position.x, y: win.position.y, w: geom.offsetWidth, h: geom.offsetHeight };
    gestureRef.current = {
      appId,
      edge,
      pointerId: e.pointerId,
      origin: { x: e.clientX, y: e.clientY },
      start,
      current: start,
      canvas: { w: cRect.width, h: cRect.height },
      raf: 0,
      pending: null
    };
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Capture can fail on synthetic/odd pointers; the window listeners below still deliver.
    }
    focusDesktopWindow(appId);

    if (edge === 'move') {
      const el = frameRefs.current[appId];
      if (el) el.style.willChange = 'transform';
    } else {
      geom.style.transition = 'none';
    }
    document.body.style.cursor = edge === 'move' ? 'grabbing' : EDGE_CURSOR[edge];
  };

  const finish = () => {
    const g = gestureRef.current;
    if (!g) return;
    gestureRef.current = null;
    if (g.raf) cancelAnimationFrame(g.raf);
    if (g.pending) flush();
    document.body.style.cursor = '';

    const geom = geomRefs.current[g.appId];
    const frame = frameRefs.current[g.appId];
    if (!geom) return;

    // Write the final geometry to the element before dropping the gesture transform, so the
    // state commit below lands on pixels that are already correct (no snap-back frame).
    geom.style.transition = 'none';
    geom.style.left = `${g.current.x}px`;
    geom.style.top = `${g.current.y}px`;
    if (g.edge !== 'move') {
      geom.style.width = `${g.current.w}px`;
      geom.style.height = `${g.current.h}px`;
    }
    if (frame) {
      frame.style.transform = '';
      frame.style.willChange = '';
    }

    updateWindowPosition(g.appId, { x: g.current.x, y: g.current.y });
    if (g.edge !== 'move') {
      updateWindowSize(g.appId, { width: g.current.w, height: g.current.h });
    }
    requestAnimationFrame(() => { geom.style.transition = ''; });
  };

  // Delivery lives on the window, not on React's event tree: a gesture keeps tracking even
  // when the pointer leaves the window or setPointerCapture is unavailable.
  // updateWindowPosition/updateWindowSize are stable useCallbacks, so the mount-once
  // closure below stays valid.
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const g = gestureRef.current;
      if (!g || g.pointerId !== e.pointerId) return;
      schedule(e.clientX, e.clientY);
    };
    const onUp = (e: PointerEvent) => {
      const g = gestureRef.current;
      if (!g || g.pointerId !== e.pointerId) return;
      finish();
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      const g = gestureRef.current;
      if (g?.raf) cancelAnimationFrame(g.raf);
      gestureRef.current = null;
    };
  }, []);

  // Zoom needs the canvas box in px, and the canvas is only measurable after mount.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const measure = () => {
      const r = canvas.getBoundingClientRect();
      setCanvasBox(prev =>
        Math.abs(prev.w - r.width) < 1 && Math.abs(prev.h - r.height) < 1 ? prev : { w: r.width, h: r.height }
      );
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  const visible = zOrder
    .map((id, i) => ({ win: windows[id], layer: layerForIndex(i, zOrder.length) }))
    .filter((entry): entry is { win: WindowState; layer: number } => Boolean(entry.win));

  return (
    <div ref={canvasRef} className="absolute inset-0 top-7 bottom-16 pointer-events-none overflow-hidden">
      <AnimatePresence>
        {visible.map(({ win, layer }) => {
          if (!win.isOpen || win.isMinimized) return null;

          const isActive = activeDesktopWindowId === win.id;
          const reduced = motionOff();
          const genie = settings.minimizeEffect !== 'scale';

          return (
            <motion.div
              key={win.id}
              data-window-id={win.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.18, ease: 'easeOut' } }}
              // Resolved at exit time, when isMinimized and the live rects are both available.
              variants={{
                out: () => (minimizeVector(win.id)
                  ? { opacity: 1, transition: { duration: genie ? 0.34 : 0.42 } }
                  : { opacity: 0, transition: { duration: 0.18, ease: 'easeOut' } })
              }}
              exit="out"
              ref={el => { geomRefs.current[win.id] = el; }}
              onPointerDown={() => focusDesktopWindow(win.id)}
              style={{
                left: win.isMaximized ? 0 : win.position.x,
                top: win.isMaximized ? 0 : win.position.y,
                width: win.isMaximized ? (canvasBox.w || '100%') : win.size.width,
                height: win.isMaximized ? (canvasBox.h || '100%') : win.size.height,
                zIndex: layer
              }}
              className="window-geom absolute pointer-events-auto"
            >
              {/* Gesture layer: pointer capture writes translate3d here and nothing else. */}
              <div
                ref={el => { frameRefs.current[win.id] = el; }}
                className="absolute inset-0"
              >
                <motion.div
                  data-window-content={win.id}
                  initial={reduced ? { scale: 1, y: 0 } : { scale: 0.95, y: 20 }}
                  animate={{ scale: 1, y: 0 }}
                  variants={{
                    out: () => {
                      if (motionOff()) return { opacity: 0, transition: { duration: 0.12 } };
                      const v = minimizeVector(win.id);
                      if (!v) return { scale: 0.93, y: 24 };
                      // Both effects fly the same vector into the app's own Dock tile; Genie
                      // accelerates into it, Scale shrinks with a symmetric ease.
                      return {
                        x: v.dx,
                        y: v.dy,
                        scale: 0.05,
                        opacity: 0.1,
                        transition: genie
                          ? { duration: 0.32, ease: [0.45, 0.05, 0.85, 0.6] }
                          : { duration: 0.4, ease: [0.42, 0, 0.58, 1] }
                      };
                    }
                  }}
                  exit="out"
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 26, mass: 1 }
                  }
                  className={`flex h-full w-full flex-col rounded-[14px] overflow-hidden border transition-shadow duration-150 ${
                    isActive
                      ? 'border-black/20 shadow-[0_24px_60px_rgba(0,0,0,0.35),0_0_0_1px_rgba(255,255,255,0.4)]'
                      : 'border-black/15 shadow-[0_16px_40px_rgba(0,0,0,0.22)] opacity-98'
                  }`}
                >
                  {/* macOS Window Titlebar */}
                  <div
                    onPointerDown={e => {
                      if (!(e.target as HTMLElement).closest('button')) {
                        begin(win.id, 'move', e);
                      }
                    }}
                    className="h-8.5 w-full bg-[#f3f4f6]/90 dark:bg-neutral-900/90 mac-glass border-b border-black/10 flex items-center justify-between px-3.5 select-none cursor-move shrink-0 touch-none text-neutral-800 dark:text-neutral-200"
                  >
                    {/* Traffic Lights */}
                    <div className="flex items-center gap-2 group/lights">
                      <button
                        onPointerDown={e => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          sound.tap();
                          closeDesktopWindow(win.id);
                        }}
                        className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] flex items-center justify-center text-[8px] text-black/60 font-bold opacity-90 group-hover/lights:opacity-100 transition-opacity cursor-pointer shadow-xs"
                        title="Close"
                      >
                        <span className="hidden group-hover/lights:inline leading-none">×</span>
                      </button>
                      <button
                        onPointerDown={e => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          sound.tap();
                          minimizeDesktopWindow(win.id);
                        }}
                        className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] flex items-center justify-center text-[8px] text-black/60 font-bold opacity-90 group-hover/lights:opacity-100 transition-opacity cursor-pointer shadow-xs"
                        title="Minimize"
                      >
                        <span className="hidden group-hover/lights:inline leading-none">−</span>
                      </button>
                      <button
                        onPointerDown={e => e.stopPropagation()}
                        onClick={(e) => {
                          e.stopPropagation();
                          sound.tap();
                          maximizeDesktopWindow(win.id);
                        }}
                        className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] flex items-center justify-center text-[8px] text-black/60 font-bold opacity-90 group-hover/lights:opacity-100 transition-opacity cursor-pointer shadow-xs"
                        title="Zoom"
                      >
                        <span className="hidden group-hover/lights:inline leading-none">+</span>
                      </button>
                    </div>

                    {/* Window Title */}
                    <div className="font-medium text-[12.5px] text-neutral-700 dark:text-neutral-200 truncate max-w-xs sm:max-w-md tracking-tight pointer-events-none">
                      {win.title}
                    </div>

                    {/* Spacer for symmetry */}
                    <div className="w-12" />
                  </div>

                  {/* Window Content */}
                  <div className="flex-1 overflow-hidden bg-white/95 dark:bg-neutral-950/95 text-neutral-900 dark:text-neutral-100">
                    <WindowContent
                      id={win.id}
                      mailComposeRequested={mailComposeRequested}
                      onInitialComposeHandled={clearMailComposeRequest}
                    />
                  </div>

                  {!win.isMaximized && HANDLES.map(({ edge, cls }) => (
                    <div
                      key={edge}
                      className={`absolute ${cls}`}
                      style={{ touchAction: 'none' }}
                      onPointerDown={e => begin(win.id, edge, e)}
                      aria-hidden="true"
                    />
                  ))}
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
