import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { APPS_REGISTRY } from '../../data/appsRegistry';
import { useOSStore } from '../../store/useOSStore';
import { AppIconGlyph } from '../ui/AppIconGlyph';
import { WidgetTile } from '../widgets/WidgetTile';
import { AppDefinition, AppId } from '../../types';

const HOME_PAGES = 3;

export const HomeScreen: React.FC = () => {
  const {
    openApp,
    theme,
    homePageIndex,
    setHomePageIndex,
    isHomeEditing,
    toggleHomeEditing,
    toggleWidgetGallery,
    placedWidgets,
    setActiveFolderId
  } = useOSStore();

  const isDark = theme === 'dark';
  const longPressTimerRef = useRef<any>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const dockApps = APPS_REGISTRY.filter((app) => app.dock);

  // Keep the portfolio catalog distributed across three swipeable iOS pages.
  // Ten icons per page matches the compact 4-column portrait home-screen grid.
  const page0AppIds: AppId[] = [
    'recruiter', 'projects', 'resume', 'chatbot', 'about',
    'skills', 'experience', 'certifications', 'education', 'contact'
  ];
  const page1AppIds: AppId[] = [
    'safari', 'mail', 'notes', 'calendar', 'analytics',
    'finder', 'camera', 'utility', 'systeminfo', 'settings'
  ];
  const page2AppIds: AppId[] = [
    'photos', 'gallery', 'music', 'videos', 'games',
    'favorites', 'trash'
  ];

  const getAppsForPage = (page: number): AppDefinition[] => {
    let ids: AppId[] = [];
    if (page === 0) ids = page0AppIds;
    else if (page === 1) ids = page1AppIds;
    else ids = page2AppIds;

    return ids
      .map((id) => APPS_REGISTRY.find((app) => app.id === id))
      .filter(Boolean) as AppDefinition[];
  };

  const currentWidgets = placedWidgets.filter((w) => w.page === homePageIndex);
  const currentApps = getAppsForPage(homePageIndex);

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
    longPressTimerRef.current = setTimeout(() => {
      toggleHomeEditing(true);
    }, 650);
  };

  const handleTouchMove = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0].clientX;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > 45) {
      if (diff > 0 && homePageIndex < HOME_PAGES - 1) {
        setHomePageIndex(homePageIndex + 1);
      } else if (diff < 0 && homePageIndex > 0) {
        setHomePageIndex(homePageIndex - 1);
      }
    }
    setTouchStartX(null);
  };

  const handleMouseDown = () => {
    longPressTimerRef.current = setTimeout(() => {
      toggleHomeEditing(true);
    }, 650);
  };

  const handleMouseUp = () => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }
  };

  // iOS renders app names in white over the wallpaper with a subtle shadow.
  const nameStyle: React.CSSProperties = {
    color: '#ffffff',
    textShadow: '0 1px 2px rgba(0,0,0,0.85), 0 2px 6px rgba(0,0,0,0.55)'
  };

  const renderIconTile = (app: AppDefinition) => (
    <motion.div
      key={app.id}
      whileTap={{ scale: isHomeEditing ? 1 : 0.92 }}
      onClick={() => {
        if (!isHomeEditing) {
          openApp(app.id);
        }
      }}
      className={`flex flex-col items-center gap-[5px] cursor-pointer ${isHomeEditing ? 'animate-jiggle' : ''}`}
    >
      <div className="relative">
        <div
          className={`ios-app-tile w-[60px] h-[60px] rounded-[13.5px] bg-gradient-to-b ${app.gradient} flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.35)] transition-transform active:scale-95`}
        >
          <AppIconGlyph name={app.iconName} className="w-[31px] h-[31px] text-white" />
        </div>
        {!isHomeEditing && app.badge != null && (
          <span className="absolute -top-[5px] -right-[5px] min-w-[20px] h-[20px] px-[5px] flex items-center justify-center rounded-full bg-[#ff3b30] text-white text-[12px] font-semibold leading-none shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
            {app.badge}
          </span>
        )}
      </div>
      <span
        className="ios-app-label text-[11px] font-normal tracking-tight truncate max-w-[76px] text-center"
        style={nameStyle}
      >
        {app.name}
      </span>
    </motion.div>
  );

  const renderFolderTile = (label: string, colors: string[], folderId: string) => (
    <motion.div
      whileTap={{ scale: isHomeEditing ? 1 : 0.92 }}
      onClick={() => {
        if (!isHomeEditing) {
          setActiveFolderId(folderId);
        }
      }}
      className={`flex flex-col items-center gap-[5px] cursor-pointer ${isHomeEditing ? 'animate-jiggle' : ''}`}
    >
      <div
        className={`ios-app-tile ios-app-folder w-[60px] h-[60px] rounded-[13.5px] backdrop-blur-xl p-[7px] grid grid-cols-2 gap-[4px] place-items-center shadow-[0_4px_10px_rgba(0,0,0,0.35)] ${
          isDark ? 'bg-white/20' : 'bg-white/70'
        }`}
      >
        {colors.map((c, i) => (
          <span key={i} className={`w-[19px] h-[19px] rounded-[4px] ${c}`} />
        ))}
      </div>
      <span
        className="ios-app-label text-[11px] font-normal tracking-tight truncate max-w-[76px] text-center"
        style={nameStyle}
      >
        {label}
      </span>
    </motion.div>
  );

  return (
    <div
      onContextMenu={(e) => {
        e.preventDefault();
        toggleHomeEditing(!isHomeEditing);
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      className="ios-wallpaper-text iphone-home-screen relative flex-1 min-h-0 w-full flex flex-col select-none overflow-hidden"
    >
      <h1 className="sr-only">Abinash Swain — AI/ML Portfolio</h1>

      {/* Edit-mode toolbar (jiggle mode) */}
      <AnimatePresence>
        {isHomeEditing && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="flex items-center justify-between px-0.5 h-[30px] mb-[2px] shrink-0 z-30"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleWidgetGallery(true);
              }}
              className="flex items-center gap-[5px] h-[28px] px-3 rounded-full bg-white/20 backdrop-blur-xl text-white text-[12px] font-semibold active:scale-95 transition-transform"
            >
              <Plus className="w-3.5 h-3.5 stroke-[2.6]" />
              <span>Add Widget</span>
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleHomeEditing(false);
              }}
              className="h-[28px] px-3 rounded-full bg-white/20 backdrop-blur-xl text-white text-[13px] font-semibold active:scale-95 transition-transform"
            >
              Done
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="flex-1 min-h-0 w-full flex flex-col justify-start"
        style={{ rowGap: 'var(--ios-home-gap)' }}
      >
        {currentWidgets.length > 0 && (
          <div
            className="grid grid-cols-4 shrink-0"
            style={{ columnGap: 'var(--ios-widget-gap)', rowGap: 'var(--ios-widget-gap)' }}
          >
            {currentWidgets.map((w) => (
              <WidgetTile key={w.instanceId} widget={w} />
            ))}
          </div>
        )}

        <div className="ios-home-grid grid grid-cols-4 shrink-0">
          {currentApps.map(renderIconTile)}

          {homePageIndex === 1 &&
            renderFolderTile('Dev Tools', ['bg-sky-500', 'bg-emerald-500', 'bg-purple-500', 'bg-amber-500'], 'folder-devtools')}

          {homePageIndex === 2 &&
            renderFolderTile('Media', ['bg-rose-500', 'bg-indigo-500', 'bg-teal-500', 'bg-pink-500'], 'folder-media')}
        </div>
      </div>

      {/* Page dots */}
      <div
        className="shrink-0 flex items-center justify-center"
        style={{ height: 'var(--ios-dots-row,24px)', gap: 'var(--ios-dots-gap,9px)' }}
      >
        {Array.from({ length: HOME_PAGES }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setHomePageIndex(i)}
            aria-label={`Go to home screen page ${i + 1}`}
            className={`w-[7px] h-[7px] rounded-full transition-colors ${
              i === homePageIndex ? 'bg-white' : 'bg-white/35'
            }`}
            style={{ boxShadow: '0 1px 3px rgba(0,0,0,0.35)' }}
          />
        ))}
      </div>

      {/* Space reserved for the dock */}
      <div style={{ height: 'var(--ios-dock-reserve)' }} className="shrink-0" aria-hidden="true" />

      {/* Dock */}
      <div
        className="absolute left-[8px] right-[8px] bg-white/20 backdrop-blur-2xl flex items-center justify-around px-[10px] ios-wallpaper-text"
        style={{
          bottom: 'var(--ios-dock-bottom)',
          height: 'var(--ios-dock-height)',
          borderRadius: 'var(--ios-dock-radius)'
        }}
      >
        {dockApps.map((app) => (
          <motion.div
            key={app.id}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              if (!isHomeEditing) {
                openApp(app.id);
              }
            }}
            className={`flex flex-col items-center cursor-pointer ${isHomeEditing ? 'animate-jiggle' : ''}`}
          >
            <div className="relative">
              <div
                className={`ios-app-tile w-[60px] h-[60px] rounded-[13.5px] bg-gradient-to-b ${app.gradient} flex items-center justify-center text-white shadow-[0_4px_10px_rgba(0,0,0,0.3)] transition-transform active:scale-95`}
              >
                <AppIconGlyph name={app.iconName} className="w-[31px] h-[31px] text-white" />
              </div>
              {!isHomeEditing && app.badge != null && (
                <span className="absolute -top-[5px] -right-[5px] min-w-[20px] h-[20px] px-[5px] flex items-center justify-center rounded-full bg-[#ff3b30] text-white text-[12px] font-semibold leading-none shadow-[0_1px_3px_rgba(0,0,0,0.4)]">
                  {app.badge}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
