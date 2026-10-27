import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Check,
  Sparkles
} from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';
import { FavoritesPage } from '../control-center/FavoritesPage';
import { MediaPage } from '../control-center/MediaPage';
import { ConnectivityPage } from '../control-center/ConnectivityPage';
import { ExpandedConnectivitySheet } from '../control-center/ExpandedConnectivitySheet';
import { ExpandedBrightnessSheet } from '../control-center/ExpandedBrightnessSheet';
import { ExpandedVolumeSheet } from '../control-center/ExpandedVolumeSheet';
import { ExpandedFlashlightSheet } from '../control-center/ExpandedFlashlightSheet';
import { ExpandedFocusSheet } from '../control-center/ExpandedFocusSheet';
import { ExpandedTimerSheet } from '../control-center/ExpandedTimerSheet';
import { ExpandedCalculatorSheet } from '../control-center/ExpandedCalculatorSheet';
import { ControlsGallerySheet } from '../control-center/ControlsGallerySheet';

export const ControlCenter: React.FC = () => {
  const {
    isControlCenterOpen,
    toggleControlCenter,
    controlCenterPage,
    theme,
    setControlCenterPage,
    isControlCenterEditing,
    toggleControlCenterEdit,
    activeToast
  } = useOSStore();

  const [activeSheet, setActiveSheet] = useState<string | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const isDark = theme === 'dark';

  const PAGES = [
    { id: 0, label: 'Favorites' },
    { id: 1, label: 'Media' },
    { id: 2, label: 'Network' }
  ];

  // Touch panning. The device viewport disables native touch scrolling (so the
  // page can never rubber-band behind the iPhone frame), which also blocks the
  // Control Center pages — so scroll them manually.
  const pageAreaRef = React.useRef<HTMLDivElement | null>(null);
  const panRef = React.useRef<{ y: number; dragging: boolean }>({ y: 0, dragging: false });
  const pageSwipeRef = React.useRef<{ x: number; y: number } | null>(null);
  const dismissRef = React.useRef<number | null>(null);

  const handleAreaTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    panRef.current = { y: t.clientY, dragging: true };
    pageSwipeRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleAreaTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    const el = pageAreaRef.current;
    if (!el || !panRef.current.dragging) return;
    const y = e.touches[0].clientY;
    const dy = panRef.current.y - y;
    panRef.current.y = y;
    const atTop = el.scrollTop <= 0;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 1;
    if ((atTop && dy < 0) || (atBottom && dy > 0)) return;
    el.scrollTop += dy;
  };

  const handleAreaTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    panRef.current.dragging = false;
    const start = pageSwipeRef.current;
    pageSwipeRef.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    // Horizontal swipe changes page (iOS 18 Control Center pages).
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      const next = controlCenterPage + (dx < 0 ? 1 : -1);
      if (next >= 0 && next <= PAGES.length - 1) {
        e.stopPropagation();
        setControlCenterPage(next);
      }
    }
  };

  // Swipe up anywhere to dismiss, like iOS.
  const handleRootTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    dismissRef.current = e.touches[0].clientY;
  };
  const handleRootTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startY = dismissRef.current;
    dismissRef.current = null;
    if (startY === null) return;
    if (startY - e.changedTouches[0].clientY > 80) {
      setActiveSheet(null);
      setIsGalleryOpen(false);
      toggleControlCenter(false);
    }
  };

  if (!isControlCenterOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: '-100%', opacity: 0.6 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '-100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 30, stiffness: 320 }}
        className={`ios-control-center ios-control-center--ios18 absolute inset-0 z-[60] flex flex-col justify-start select-none overflow-hidden ${isDark ? 'ios-control-center--dark' : 'ios-control-center--light'}`}
        onTouchStart={handleRootTouchStart}
        onTouchEnd={handleRootTouchEnd}
        onClick={() => {
          if (activeSheet) {
            setActiveSheet(null);
          } else if (isGalleryOpen) {
            setIsGalleryOpen(false);
          } else if (isControlCenterEditing) {
            toggleControlCenterEdit(false);
          } else {
            toggleControlCenter();
          }
        }}
      >
        {/* The device frame's status bar already paints above this layer. */}
        <div aria-hidden="true" className="shrink-0 h-1" />

        {/* Top bar — iOS 18 keeps only a "+" (add a control) and a small Edit pill. */}
        <div
          className="w-full pt-4 px-6 pb-1 flex items-center justify-between shrink-0 z-30"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={() => setIsGalleryOpen(true)}
            aria-label="Add Control"
            title="Add a Control"
            className="ios-cc-circle"
          >
            <Plus className="w-[1.15rem] h-[1.15rem]" />
          </button>

          <button
            onClick={() => toggleControlCenterEdit()}
            className={`ios-cc-pill ${isControlCenterEditing ? 'ios-cc-pill--active' : ''}`}
          >
            {isControlCenterEditing ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Done</span>
              </>
            ) : (
              <span>Edit</span>
            )}
          </button>
        </div>

        {/* Scrollable Page Container (also handles page swipe + manual pan) */}
        <div
          ref={pageAreaRef}
          className="flex-1 w-full overflow-y-auto no-scrollbar pt-2 px-4 flex flex-col items-center z-10"
          onTouchStart={handleAreaTouchStart}
          onTouchMove={handleAreaTouchMove}
          onTouchEnd={handleAreaTouchEnd}
          onClick={(e) => e.stopPropagation()}
        >
          {controlCenterPage === 0 && (
            <FavoritesPage
              onOpenSheet={(sheet) => setActiveSheet(sheet)}
              onNavigateToMedia={() => setControlCenterPage(1)}
              onOpenGallery={() => setIsGalleryOpen(true)}
            />
          )}

          {controlCenterPage === 1 && (
            <MediaPage
              onOpenVolumeSheet={() => setActiveSheet('volume')}
            />
          )}

          {controlCenterPage === 2 && (
            <ConnectivityPage />
          )}
        </div>

        {/* Bottom page dots — iOS 18 pages, not a top switcher. */}
        <div
          className="w-full pt-2 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] flex items-center justify-center gap-2 shrink-0 z-30"
          onClick={(e) => e.stopPropagation()}
        >
          {PAGES.map((page) => (
            <button
              key={page.id}
              aria-label={`Control Center page ${page.id + 1} — ${page.label}`}
              data-active={controlCenterPage === page.id}
              onClick={() => setControlCenterPage(page.id)}
              className="ios-cc-dot"
            />
          ))}
        </div>

        {/* Active Toast Notification */}
        <AnimatePresence>
          {activeToast && (
            <motion.div
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -50, opacity: 0 }}
              className={`absolute top-14 left-4 right-4 z-50 p-3 rounded-2xl border shadow-2xl backdrop-blur-2xl flex items-center gap-3 ${isDark ? 'bg-zinc-900/95 border-white/20 text-white' : 'bg-white/95 border-black/10 text-zinc-900'}`}
            >
              <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4" />
              </div>
              <div className="leading-tight truncate">
                <p className="text-xs font-bold">{activeToast.title}</p>
                {activeToast.subtitle && (
                  <p className="text-[10px] text-zinc-400 truncate">{activeToast.subtitle}</p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Expanded Sheet Modal Backdrop */}
        <AnimatePresence>
          {activeSheet && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 bg-black/60 backdrop-blur-xl flex items-center justify-center p-4"
              onClick={() => setActiveSheet(null)}
            >
              {activeSheet === 'connectivity' && (
                <ExpandedConnectivitySheet onClose={() => setActiveSheet(null)} />
              )}
              {activeSheet === 'brightness' && (
                <ExpandedBrightnessSheet onClose={() => setActiveSheet(null)} />
              )}
              {activeSheet === 'volume' && (
                <ExpandedVolumeSheet onClose={() => setActiveSheet(null)} />
              )}
              {activeSheet === 'flashlight' && (
                <ExpandedFlashlightSheet onClose={() => setActiveSheet(null)} />
              )}
              {activeSheet === 'focus' && (
                <ExpandedFocusSheet onClose={() => setActiveSheet(null)} />
              )}
              {activeSheet === 'timer' && (
                <ExpandedTimerSheet onClose={() => setActiveSheet(null)} />
              )}
              {activeSheet === 'calculator' && (
                <ExpandedCalculatorSheet onClose={() => setActiveSheet(null)} />
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Controls Gallery Sheet Modal */}
        <AnimatePresence>
          {isGalleryOpen && (
            <ControlsGallerySheet onClose={() => setIsGalleryOpen(false)} />
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
};
