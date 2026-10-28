import React from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, animate } from 'motion/react';
import { Check, Plus } from 'lucide-react';
import { useOSStore } from '../../store/useOSStore';
import { CcTileActions } from '../control-center/CcTile';
import { ControlGrid } from '../control-center/ControlGrid';
import { ControlCenterHomePage } from '../control-center/ControlCenterHomePage';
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
import { IOS_EASE, IOS_SPRING_FAST, clamp } from '../../utils/motion';

const OPEN_DISTANCE = 210;
const PAGE_STEP = 260;

export const ControlCenter: React.FC = () => {
  const {
    isControlCenterOpen,
    toggleControlCenter,
    controlCenterPage,
    setControlCenterPage,
    ccPages,
    isControlCenterEditing,
    toggleControlCenterEdit
  } = useOSStore();

  const [activeSheet, setActiveSheet] = React.useState<string | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = React.useState(false);
  const [visible, setVisible] = React.useState(isControlCenterOpen);
  const [previewPage, setPreviewPage] = React.useState(controlCenterPage);
  const [pageHeight, setPageHeight] = React.useState(0);
  const phase = React.useRef<'closed' | 'drag' | 'open' | 'closing'>('closed');
  const pageAreaRef = React.useRef<HTMLDivElement | null>(null);

  const progress = useMotionValue(isControlCenterOpen ? 1 : 0);
  const scale = useTransform(progress, [0, 1], [0.86, 1]);
  const panelY = useTransform(progress, [0, 1], [-34, 0]);
  const radius = useTransform(progress, [0, 1], [46, 0]);
  const dim = useTransform(progress, [0, 1], [0, 0.55]);

  const pageCount = ccPages.length;
  const page = clamp(previewPage, 0, pageCount - 1);

  // Track the pager viewport height so pages can be stacked and translated.
  React.useLayoutEffect(() => {
    const measure = () => {
      const height = pageAreaRef.current?.clientHeight || 0;
      setPageHeight(height);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (pageAreaRef.current) observer.observe(pageAreaRef.current);
    return () => observer.disconnect();
  }, [visible]);

  React.useEffect(() => {
    if (isControlCenterOpen) {
      setPreviewPage(controlCenterPage);
      if (phase.current === 'closed' || phase.current === 'closing') {
        phase.current = 'open';
        setVisible(true);
        animate(progress, 1, IOS_SPRING_FAST);
      }
    } else if (phase.current === 'open') {
      phase.current = 'closing';
      animate(progress, 0, { duration: 0.2, ease: IOS_EASE }).then(() => {
        phase.current = 'closed';
        setVisible(false);
        setActiveSheet(null);
        setIsGalleryOpen(false);
        toggleControlCenterEdit(false);
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isControlCenterOpen]);

  const finishOpen = (targetPage: number) => {
    phase.current = 'open';
    setPreviewPage(targetPage);
    setControlCenterPage(targetPage);
    toggleControlCenter(true);
    animate(progress, 1, IOS_SPRING_FAST);
  };

  const close = () => {
    if (phase.current === 'closing') return;
    phase.current = 'closing';
    animate(progress, 0, { duration: 0.2, ease: IOS_EASE }).then(() => {
      phase.current = 'closed';
      setVisible(false);
      setActiveSheet(null);
      setIsGalleryOpen(false);
      toggleControlCenterEdit(false);
      toggleControlCenter(false);
    });
  };

  // ---- open from the top-right corner, following the finger -----------------
  // Listeners live on window: the panel mounts as soon as the drag starts, so
  // the hotspot itself is unmounted mid-gesture and cannot hold capture.
  const handleOpenPointerDown = (event: React.PointerEvent) => {
    if (isControlCenterOpen || phase.current === 'drag') return;
    event.preventDefault();
    const startY = event.clientY;
    const startX = event.clientX;
    const startTime = performance.now();
    let dy = 0;
    let dx = 0;
    let targetPage = 0;

    phase.current = 'drag';
    setVisible(true);
    progress.set(0);

    const onMove = (moveEvent: PointerEvent) => {
      dy = Math.max(0, moveEvent.clientY - startY);
      dx = moveEvent.clientX - startX;
      progress.set(clamp(dy / OPEN_DISTANCE, 0, 1));
      targetPage =
        dy > OPEN_DISTANCE * 0.9
          ? clamp(Math.round((dy - OPEN_DISTANCE) / PAGE_STEP), 0, pageCount - 1)
          : 0;
      setPreviewPage(targetPage);
    };

    const finish = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      const elapsed = Math.max(1, performance.now() - startTime);
      const velocity = dy / elapsed;
      const isTap = dy < 6 && Math.abs(dx) < 6 && elapsed < 400;
      if (isTap || dy > OPEN_DISTANCE * 0.3 || velocity > 0.55) {
        finishOpen(targetPage);
      } else {
        phase.current = 'closing';
        animate(progress, 0, { duration: 0.18, ease: IOS_EASE }).then(() => {
          phase.current = 'closed';
          setVisible(false);
        });
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
  };

  // ---- page navigation + swipe-up-to-close on the open panel ---------------
  const navRef = React.useRef<{
    startY: number;
    startX: number;
    startTime: number;
    base: number;
    dismissZone: boolean;
  } | null>(null);
  const [dragOffset, setDragOffset] = React.useState(0);

  const handlePanelPointerDown = (event: React.PointerEvent) => {
    if (isControlCenterEditing) return;
    const target = event.target as HTMLElement;
    if (target.closest('[data-cc-tile]') || target.closest('button, a, input')) return;
    const height = event.currentTarget.clientHeight;
    navRef.current = {
      startY: event.clientY,
      startX: event.clientX,
      startTime: performance.now(),
      base: page,
      // Swiping up from the bottom strip (page name area) dismisses, like iOS.
      dismissZone: event.clientY - event.currentTarget.getBoundingClientRect().top > height - 120
    };
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {}
  };

  const handlePanelPointerMove = (event: React.PointerEvent) => {
    const nav = navRef.current;
    if (!nav) return;
    const dy = event.clientY - nav.startY;
    // Rubber-band past the first and last page.
    const atEdge = (nav.base === 0 && dy > 0) || (nav.base === pageCount - 1 && dy < 0);
    setDragOffset(atEdge ? dy * 0.28 : dy);
  };

  const handlePanelPointerUp = (event: React.PointerEvent) => {
    const nav = navRef.current;
    navRef.current = null;
    if (!nav) return;
    const dy = event.clientY - nav.startY;
    const dx = event.clientX - nav.startX;
    const elapsed = Math.max(1, performance.now() - nav.startTime);
    const velocity = dy / elapsed;
    setDragOffset(0);

    // A plain tap on empty space dismisses Control Center, like iOS.
    if (Math.abs(dy) < 6 && Math.abs(dx) < 6 && elapsed < 450) {
      close();
      return;
    }

    const threshold = Math.max(48, pageHeight * 0.16);
    if (nav.dismissZone && dy < -30) {
      close();
      return;
    }
    if (dy < -threshold || velocity < -0.55) {
      // Past the last page an upward swipe dismisses instead of paging.
      if (nav.base >= pageCount - 1) {
        close();
        return;
      }
      setControlCenterPage(Math.min(pageCount - 1, nav.base + 1));
      setPreviewPage(Math.min(pageCount - 1, nav.base + 1));
      return;
    }
    if (dy > threshold || velocity > 0.55) {
      const next = Math.max(0, nav.base - 1);
      setControlCenterPage(next);
      setPreviewPage(next);
    }
  };

  React.useEffect(() => {
    setPreviewPage(controlCenterPage);
  }, [controlCenterPage]);

  const openPage = (kind: 'music' | 'home' | 'connectivity') => {
    const index = ccPages.findIndex((item) => item.kind === kind);
    if (index >= 0) {
      setControlCenterPage(index);
      setPreviewPage(index);
    }
  };

  const tileActions: CcTileActions = {
    openSheet: (sheet) => setActiveSheet(sheet),
    openPage
  };

  const renderPage = (index: number) => {
    const item = ccPages[index];
    if (!item) return null;
    if (item.kind === 'music') return <MediaPage onOpenVolumeSheet={() => setActiveSheet('volume')} />;
    if (item.kind === 'home') return <ControlCenterHomePage />;
    if (item.kind === 'connectivity') return <ConnectivityPage />;
    return (
      <ControlGrid
        pageIndex={index}
        tiles={item.tiles}
        actions={tileActions}
      />
    );
  };

  return (
    <>
      {/* Corner hotspot: pull down from the top-right to reveal Control Center */}
      {!visible && (
        <div
          aria-hidden="true"
          data-testid="cc-hotspot"
          className="absolute top-0 right-0 z-[125] w-[42%] h-[58px]"
          style={{ touchAction: 'none' }}
          onPointerDown={handleOpenPointerDown}
        />
      )}

      {visible && (
        <div className="absolute inset-0 z-[130]">
          <motion.div
            aria-hidden="true"
            onClick={() => {
              if (isControlCenterEditing) return;
              if (activeSheet) setActiveSheet(null);
              else if (isGalleryOpen) setIsGalleryOpen(false);
              else close();
            }}
            className="absolute inset-0 bg-black"
            style={{ opacity: dim }}
          />

          <motion.div
            data-testid="cc-panel"
            className="absolute inset-0 flex flex-col overflow-hidden"
            style={{
              scale,
              y: panelY,
              borderRadius: radius,
              transformOrigin: 'top right',
              background: 'rgba(12,14,20,0.62)',
              backdropFilter: 'blur(42px) saturate(180%)',
              WebkitBackdropFilter: 'blur(42px) saturate(180%)',
              boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 24px 60px rgba(0,0,0,0.45)'
            }}
            onPointerDown={handlePanelPointerDown}
            onPointerMove={handlePanelPointerMove}
            onPointerUp={handlePanelPointerUp}
          >
            {/* Top bar */}
            <div
              className="relative z-30 shrink-0 flex items-center justify-between px-5 pt-3 pb-1"
              onPointerDown={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                aria-label="Add a control"
                className="w-9 h-9 rounded-full bg-white/15 text-white flex items-center justify-center active:scale-95 transition-transform"
                style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.18)' }}
              >
                <Plus className="w-4 h-4" strokeWidth={2.6} />
              </button>

              <button
                type="button"
                onClick={() => toggleControlCenterEdit()}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1 active:scale-95 transition-all ${
                  isControlCenterEditing ? 'bg-[#0a84ff] text-white' : 'bg-white/15 text-white'
                }`}
              >
                {isControlCenterEditing ? (
                  <>
                    <Check className="w-3 h-3" strokeWidth={3} />
                    <span>Done</span>
                  </>
                ) : (
                  <span>Edit</span>
                )}
              </button>
            </div>

            {/* Pages */}
            <div
              ref={pageAreaRef}
              data-testid="cc-pages"
              className="relative flex-1 min-h-0 w-full overflow-hidden"
            >
              <motion.div
                className="absolute inset-x-0 top-0"
                animate={{ y: -page * pageHeight + dragOffset }}
                transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              >
                {ccPages.map((item, index) => (
                  <div
                    key={item.id}
                    className="w-full px-4 flex justify-center"
                    style={{ height: pageHeight || undefined, minHeight: pageHeight || undefined }}
                  >
                    <div className="w-full pt-2 pb-3 overflow-y-auto no-scrollbar flex justify-center">
                      {renderPage(index)}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right-edge page dots */}
            {pageCount > 1 && (
              <div
                className="absolute right-1.5 top-1/2 -translate-y-1/2 z-30 flex flex-col items-center gap-1.5"
                onPointerDown={(event) => event.stopPropagation()}
              >
                {ccPages.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Control Center page ${index + 1} — ${item.name}`}
                    onClick={() => {
                      setControlCenterPage(index);
                      setPreviewPage(index);
                    }}
                    className={`w-[5px] rounded-full transition-all ${
                      index === page ? 'h-[18px] bg-white' : 'h-[5px] bg-white/35'
                    }`}
                  />
                ))}
              </div>
            )}

            {/* Page name — iOS shows it only while switching */}
            <div
              data-testid="cc-page-name"
              className="shrink-0 pb-3 text-center text-[10px] font-medium text-white/40"
            >
              {ccPages[page]?.name}
            </div>
          </motion.div>
        </div>
      )}

      <AnimatePresence>
        {activeSheet && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: IOS_EASE }}
            className="absolute inset-0 z-[140] bg-black/55 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setActiveSheet(null)}
          >
            {activeSheet === 'connectivity' && (
              <ExpandedConnectivitySheet onClose={() => setActiveSheet(null)} />
            )}
            {activeSheet === 'brightness' && (
              <ExpandedBrightnessSheet onClose={() => setActiveSheet(null)} />
            )}
            {activeSheet === 'volume' && <ExpandedVolumeSheet onClose={() => setActiveSheet(null)} />}
            {activeSheet === 'flashlight' && (
              <ExpandedFlashlightSheet onClose={() => setActiveSheet(null)} />
            )}
            {activeSheet === 'focus' && <ExpandedFocusSheet onClose={() => setActiveSheet(null)} />}
            {activeSheet === 'timer' && <ExpandedTimerSheet onClose={() => setActiveSheet(null)} />}
            {activeSheet === 'calculator' && (
              <ExpandedCalculatorSheet onClose={() => setActiveSheet(null)} />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isGalleryOpen && <ControlsGallerySheet onClose={() => setIsGalleryOpen(false)} />}
      </AnimatePresence>
    </>
  );
};
