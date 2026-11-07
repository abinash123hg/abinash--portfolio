import React, { useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Search, X } from 'lucide-react';
import { APPS_REGISTRY } from '../../data/appsRegistry';
import { AppDefinition } from '../../types';
import { HomeIconAppearance, useOSStore } from '../../store/useOSStore';
import { IconSurface } from './IconSurface';
import { IOS_SPRING_FAST } from '../../utils/motion';

const GROUPS: { key: AppDefinition['category']; title: string }[] = [
  { key: 'professional', title: 'Professional' },
  { key: 'system', title: 'System' },
  { key: 'media', title: 'Media & Games' },
  { key: 'utility', title: 'Utilities' }
];

const NAME_STYLE: React.CSSProperties = {
  color: '#ffffff',
  textShadow: '0 1px 2px rgba(0,0,0,0.8)'
};

const firstLetter = (name: string) => {
  const initial = name.trim().charAt(0).toUpperCase();
  return initial >= 'A' && initial <= 'Z' ? initial : '#';
};

interface AppLibraryProps {
  appearance: HomeIconAppearance;
  onOpenApp: (id: AppDefinition['id']) => void;
}

/** Last home-screen page: every app, grouped the way iOS App Library does. */
export const AppLibrary: React.FC<AppLibraryProps> = ({ appearance, onOpenApp }) => {
  const [query, setQuery] = useState('');
  const [groupOpen, setGroupOpen] = useState<AppDefinition['category'] | null>(null);
  const [alphaOpen, setAlphaOpen] = useState(false);
  const reduceMotion = useOSStore().reduceMotion;
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);

  const grouped = useMemo(
    () =>
      GROUPS.map((group) => ({
        ...group,
        apps: APPS_REGISTRY.filter((app) => app.category === group.key)
      })),
    []
  );

  const alphabetical = useMemo(() => {
    const buckets = new Map<string, AppDefinition[]>();
    for (const app of APPS_REGISTRY) {
      const letter = firstLetter(app.name);
      const bucket = buckets.get(letter);
      if (bucket) bucket.push(app);
      else buckets.set(letter, [app]);
    }
    return [...buckets.entries()]
      .map(([letter, apps]) => ({
        letter,
        apps: [...apps].sort((a, b) => a.name.localeCompare(b.name))
      }))
      .sort((a, b) => (a.letter === '#' ? 1 : b.letter === '#' ? -1 : a.letter.localeCompare(b.letter)));
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return APPS_REGISTRY.filter(
      (app) =>
        app.name.toLowerCase().includes(q) ||
        (app.subtitle || '').toLowerCase().includes(q)
    );
  }, [query]);

  const openGroup = grouped.find((group) => group.key === groupOpen);

  // The rail is an index into the A–Z list, so picking a letter may have to
  // build that list first — and AnimatePresence only mounts it once the groups
  // view has finished leaving. Poll for the section rather than guess a delay.
  const jumpToLetter = (letter: string) => {
    setGroupOpen(null);
    setAlphaOpen(true);
    const deadline = performance.now() + 1200;
    const seek = () => {
      const container = scrollRef.current;
      const section = container?.querySelector<HTMLElement>(`[data-letter="${letter}"]`);
      if (container && section) {
        const top = section.getBoundingClientRect().top - container.getBoundingClientRect().top + container.scrollTop;
        container.scrollTo({ top: Math.max(0, top - 4), behavior: reduceMotion ? 'auto' : 'smooth' });
        return;
      }
      if (performance.now() < deadline) requestAnimationFrame(seek);
    };
    requestAnimationFrame(seek);
  };

  const moveRailFocus = (event: React.KeyboardEvent, delta: number) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const buttons = [...(railRef.current?.querySelectorAll<HTMLButtonElement>('button:not([disabled])') ?? [])];
    if (buttons.length === 0) return;
    const index = buttons.indexOf(event.currentTarget as HTMLButtonElement);
    const next = buttons[Math.min(buttons.length - 1, Math.max(0, index + delta))];
    next?.focus();
  };

  const showRail = !query.trim() && !groupOpen;

  return (
    <div
      className="relative h-full min-w-0 flex-1 flex flex-col"
      data-testid="app-library"
      style={{
        background: 'rgba(8,8,12,0.26)',
        backdropFilter: 'blur(36px) saturate(160%)',
        WebkitBackdropFilter: 'blur(36px) saturate(160%)'
      }}
    >
      <div className="shrink-0 px-1 pt-1 pb-2">
        <div className="relative flex items-center">
          <Search className="absolute left-3 w-[15px] h-[15px] text-white/60 pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="App Library"
            aria-label="Search App Library"
            data-testid="app-library-search"
            className="w-full h-[36px] pl-9 pr-8 rounded-[12px] bg-black/25 backdrop-blur-xl border border-white/15 text-[13px] text-white placeholder-white/55 focus:outline-none focus:border-white/35"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-2 w-5 h-5 rounded-full bg-white/20 flex items-center justify-center"
            >
              <X className="w-3 h-3 text-white" />
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 min-h-0 overflow-y-auto px-1 pb-3"
        style={{
          overscrollBehavior: 'contain',
          scrollbarWidth: 'none',
          // Inline so it beats the px-1 utility: content stays clear of the rail.
          paddingRight: showRail ? 22 : 4
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {groupOpen && openGroup ? (
            <motion.div
              key={`group-${groupOpen}`}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 24 }}
              transition={IOS_SPRING_FAST}
            >
              <div className="flex items-center gap-1 mb-2">
                <button
                  onClick={() => setGroupOpen(null)}
                  aria-label="Back to App Library"
                  className="flex items-center text-[#0a84ff] text-[15px] active:opacity-60"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={2.4} />
                  App Library
                </button>
              </div>
              <h2 className="text-[26px] leading-none font-bold tracking-tight mb-3">{openGroup.title}</h2>
              <div className="grid grid-cols-4 gap-y-5 gap-x-2">
                {openGroup.apps.map((app) => (
                  <button
                    key={app.id}
                    onClick={() => onOpenApp(app.id)}
                    className="flex flex-col items-center gap-1.5 active:opacity-70"
                  >
                    <IconSurface app={app} appearance={appearance} size="52px" radius="12px" />
                    <span className="text-[10px] leading-tight truncate max-w-[68px]" style={NAME_STYLE}>
                      {app.name}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          ) : query.trim() ? (
            <motion.div key="results" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {results.length === 0 ? (
                <p className="text-center text-[13px] text-white/60 pt-10">No apps found</p>
              ) : (
                <div className="rounded-[18px] bg-white/12 backdrop-blur-2xl border border-white/12 overflow-hidden">
                  {results.map((app, index) => (
                    <button
                      key={app.id}
                      onClick={() => onOpenApp(app.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2.5 text-left active:bg-white/10 ${
                        index > 0 ? 'border-t border-white/10' : ''
                      }`}
                    >
                      <IconSurface app={app} appearance={appearance} size="36px" radius="9px" />
                      <span className="min-w-0">
                        <span className="block text-[14px] font-medium truncate" style={NAME_STYLE}>
                          {app.name}
                        </span>
                        {app.subtitle && (
                          <span className="block text-[11px] text-white/60 truncate">{app.subtitle}</span>
                        )}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          ) : alphaOpen ? (
            <motion.div key="alpha" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="flex items-center gap-1 mb-2">
                <button
                  onClick={() => setAlphaOpen(false)}
                  aria-label="Back to App Library groups"
                  className="flex items-center text-[#0a84ff] text-[15px] active:opacity-60"
                >
                  <ChevronLeft className="w-5 h-5" strokeWidth={2.4} />
                  App Library
                </button>
              </div>
              <h2 className="text-[26px] leading-none font-bold tracking-tight mb-3">A–Z</h2>
              {alphabetical.map(({ letter, apps }) => (
                <section key={letter} data-letter={letter} data-testid={`az-section-${letter}`}>
                  <h3
                    className="sticky top-0 z-10 py-1 text-[13px] font-semibold text-white/75"
                    style={{ background: 'rgba(20,20,24,0.72)', backdropFilter: 'blur(12px)' }}
                  >
                    {letter}
                  </h3>
                  <div className="rounded-[18px] bg-white/12 backdrop-blur-2xl border border-white/12 overflow-hidden mb-3">
                    {apps.map((app, index) => (
                      <button
                        key={app.id}
                        onClick={() => onOpenApp(app.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 text-left active:bg-white/10 ${
                          index > 0 ? 'border-t border-white/10' : ''
                        }`}
                      >
                        <IconSurface app={app} appearance={appearance} size="36px" radius="9px" />
                        <span className="min-w-0">
                          <span className="block text-[14px] font-medium truncate" style={NAME_STYLE}>
                            {app.name}
                          </span>
                          {app.subtitle && (
                            <span className="block text-[11px] text-white/60 truncate">{app.subtitle}</span>
                          )}
                        </span>
                      </button>
                    ))}
                  </div>
                </section>
              ))}
            </motion.div>
          ) : (
            <motion.div key="groups" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <h2 className="text-[26px] leading-none font-bold tracking-tight mb-3">App Library</h2>
              <div className="grid grid-cols-2 gap-3">
                {grouped.map((group) => (
                  <div
                    key={group.key}
                    data-testid={`library-group-${group.key}`}
                    className="relative rounded-[24px] bg-white/14 backdrop-blur-2xl border border-white/15 p-2.5 overflow-hidden"
                  >
                    <button
                      onClick={() => setGroupOpen(group.key)}
                      className="flex items-center justify-between w-full mb-2 px-0.5 active:opacity-70"
                    >
                      <span className="text-[12px] font-semibold" style={NAME_STYLE}>
                        {group.title}
                      </span>
                      <ChevronLeft className="w-3.5 h-3.5 text-white/60 rotate-180" strokeWidth={2.6} />
                    </button>
                    <div className="grid grid-cols-3 gap-y-2.5 gap-x-1">
                      {group.apps.slice(0, 6).map((app) => (
                        <button
                          key={app.id}
                          onClick={() => onOpenApp(app.id)}
                          className="flex flex-col items-center gap-1 active:opacity-70"
                        >
                          <IconSurface app={app} appearance={appearance} size="42px" radius="10px" />
                          <span className="text-[9px] leading-tight truncate max-w-[54px]" style={NAME_STYLE}>
                            {app.name}
                          </span>
                        </button>
                      ))}
                    </div>
                    {group.apps.length > 6 && (
                      <button
                        onClick={() => setGroupOpen(group.key)}
                        className="mt-2 w-full text-[9.5px] text-white/65 text-left px-0.5"
                      >
                        {group.apps.length - 6} more
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {showRail && (
        <div
          ref={railRef}
          data-testid="library-az-rail"
          role="navigation"
          aria-label="App Library A to Z index"
          className="absolute right-0 top-[52px] bottom-1 z-20 flex flex-col items-center justify-center gap-[1px] pr-0.5 pl-1"
        >
          {alphabetical.map(({ letter }) => (
            <button
              key={letter}
              type="button"
              data-testid={`az-letter-${letter}`}
              onClick={() => jumpToLetter(letter)}
              onKeyDown={(event) => moveRailFocus(event, event.key === 'ArrowDown' ? 1 : -1)}
              aria-label={`Jump to apps starting with ${letter}`}
              className="text-[9.5px] leading-[11px] font-semibold text-[#0a84ff] rounded-full px-[3px] active:bg-white/15 focus:outline-none focus-visible:bg-white/25"
            >
              {letter}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
