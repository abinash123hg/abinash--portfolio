import React from 'react';
import { motion, AnimatePresence, animate, useMotionValue } from 'motion/react';
import { useOSStore } from '../../store/useOSStore';

// App Components
import { RecruiterApp } from '../../apps/RecruiterApp';
import { AboutApp } from '../../apps/AboutApp';
import { ProjectsApp } from '../../apps/ProjectsApp';
import { ExperienceApp } from '../../apps/ExperienceApp';
import { EducationApp } from '../../apps/EducationApp';
import { CertificationsApp } from '../../apps/CertificationsApp';
import { SkillsApp } from '../../apps/SkillsApp';
import { ResumeApp } from '../../apps/ResumeApp';
import { ChatbotApp } from '../../apps/ChatbotApp';
import { ContactApp } from '../../apps/ContactApp';
import { SafariApp } from '../../apps/SafariApp';
import { NotesApp } from '../../apps/NotesApp';
import { CalendarApp } from '../../apps/CalendarApp';
import { MusicApp } from '../../apps/MusicApp';
import { PhotosApp } from '../../apps/PhotosApp';
import { CameraApp } from '../../apps/CameraApp';
import { GamesApp } from '../../apps/GamesApp';
import { FavoritesApp } from '../../apps/FavoritesApp';
import { FinderApp } from '../../apps/FinderApp';
import { MailApp } from '../../apps/MailApp';
import { MessagesApp } from '../../apps/MessagesApp';
import { AnalyticsApp } from '../../apps/AnalyticsApp';
import { SettingsApp } from '../../apps/SettingsApp';
import { SystemInfoApp } from '../../apps/SystemInfoApp';
import { UtilityApp } from '../../apps/UtilityApp';
import { TrashApp } from '../../apps/TrashApp';
import { VideosApp } from '../../apps/VideosApp';
import { ClockApp } from '../../apps/ClockApp';
import { CalculatorApp } from '../../apps/CalculatorApp';
import { WeatherApp } from '../../apps/WeatherApp';
import { PhoneApp } from '../../apps/PhoneApp';
import { MapsApp } from '../../apps/MapsApp';
import { WalletApp } from '../../apps/WalletApp';
import { CVApp } from '../../apps/CVApp';
import { CertificatePreview } from '../../apps/CertificatePreview';
import { EmptyState } from '../../apps/EmptyState';
import { PullToRefresh } from '../ui/PullToRefresh';
import { APPS_REGISTRY } from '../../data/appsRegistry';
import { IOS_SPRING_FAST, IOS_SPRING_SNAP } from '../../utils/motion';

interface EdgeDrag {
  startX: number;
  startY: number;
  active: boolean;
  lastX: number;
  lastT: number;
  vx: number;
}

export const AppContainer: React.FC = () => {
  const { activeApp, theme, appOrigin, keyboardVisible } = useOSStore();
  const isDark = theme === 'dark';

  const activeAppMeta = APPS_REGISTRY.find((a) => a.id === activeApp);
  const appTitle = activeAppMeta?.name || (activeApp ? activeApp.charAt(0).toUpperCase() + activeApp.slice(1) : 'App');

  const edgeX = useMotionValue(0);
  const edgeDrag = React.useRef<EdgeDrag | null>(null);

  /**
   * Transform that puts the window exactly on top of the icon that was tapped:
   * scaling around the window centre is enough because the target is centred,
   * so translating by the icon-centre offset lands the shrunken window in place.
   * CSS transform only — no width/height animation.
   */
  const originTransform = React.useMemo(() => {
    if (!appOrigin || typeof document === 'undefined') return null;
    const viewport = document.querySelector('.ios-device-viewport');
    const rect = viewport?.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return null;
    return {
      x: appOrigin.x + appOrigin.w / 2 - rect.left - rect.width / 2,
      y: appOrigin.y + appOrigin.h / 2 - rect.top - rect.height / 2,
      scaleX: Math.max(0.03, appOrigin.w / rect.width),
      scaleY: Math.max(0.03, appOrigin.h / rect.height),
      radius: Math.round(appOrigin.w * 0.225)
    };
  }, [appOrigin, activeApp]);

  const viewportLeft = () => {
    const viewport = document.querySelector('.ios-device-viewport');
    return viewport?.getBoundingClientRect() || null;
  };

  const handleEdgeDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = viewportLeft();
    if (!rect) return;
    if (event.clientX - rect.left > 26) return;
    edgeDrag.current = {
      startX: event.clientX,
      startY: event.clientY,
      active: false,
      lastX: event.clientX,
      lastT: performance.now(),
      vx: 0
    };
  };

  const handleEdgeMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = edgeDrag.current;
    const rect = viewportLeft();
    if (!drag || !rect) return;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT);
    drag.vx = (event.clientX - drag.lastX) / dt;
    drag.lastX = event.clientX;
    drag.lastT = now;

    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!drag.active) {
      if (dx < 10 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      drag.active = true;
      event.currentTarget.setPointerCapture(event.pointerId);
    }
    edgeX.set(Math.min(rect.width * 0.92, Math.max(0, dx)));
  };

  const finishEdge = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = edgeDrag.current;
    edgeDrag.current = null;
    if (!drag?.active) return;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    const travelled = edgeX.get();
    const rect = viewportLeft();
    const commit = travelled > (rect ? rect.width * 0.24 : 92) || drag.vx > 0.45;
    if (commit) {
      // Apps that can pop a screen call preventDefault(); root screens let the
      // swipe rubber-band back like iOS does when there is nowhere to go.
      const back = new CustomEvent('ios:edge-back', { cancelable: true });
      window.dispatchEvent(back);
      if (back.defaultPrevented) {
        animate(edgeX, 0, IOS_SPRING_SNAP);
        return;
      }
    }
    animate(edgeX, 0, IOS_SPRING_FAST);
  };

  const renderActiveApp = () => {
    switch (activeApp) {
      case 'recruiter':
        return <RecruiterApp />;
      case 'about':
        return <AboutApp />;
      case 'projects':
        return <ProjectsApp />;
      case 'experience':
        return <ExperienceApp />;
      case 'education':
        return <EducationApp />;
      case 'certifications':
        return <CertificationsApp />;
      case 'certificatepreview':
      case 'certificate-preview':
        return <CertificatePreview />;
      case 'skills':
        return <SkillsApp />;
      case 'resume':
        return <ResumeApp />;
      case 'cv':
        return <CVApp />;
      case 'chatbot':
        return <ChatbotApp />;
      case 'contact':
        return <ContactApp />;
      case 'safari':
        return <SafariApp />;
      case 'notes':
        return <NotesApp />;
      case 'calendar':
        return <CalendarApp />;
      case 'music':
        return <MusicApp />;
      case 'photos':
      case 'gallery':
        return <PhotosApp />;
      case 'camera':
        return <CameraApp />;
      case 'games':
        return <GamesApp />;
      case 'favorites':
        return <FavoritesApp />;
      case 'finder':
        return <FinderApp />;
      case 'mail':
        return <MailApp />;
      case 'messages':
        return <MessagesApp />;
      case 'analytics':
        return <AnalyticsApp />;
      case 'settings':
        return <SettingsApp />;
      case 'systeminfo':
        return <SystemInfoApp />;
      case 'utility':
        return <UtilityApp />;
      case 'trash':
        return <TrashApp />;
      case 'videos':
        return <VideosApp />;
      case 'clock':
        return <ClockApp />;
      case 'calculator':
        return <CalculatorApp />;
      case 'weather':
        return <WeatherApp />;
      case 'phone':
        return <PhoneApp />;
      case 'maps':
        return <MapsApp />;
      case 'wallet':
        return <WalletApp />;
      default:
        return <EmptyState title={activeApp || 'App'} />;
    }
  };

  const restingBottom = keyboardVisible ? 'var(--ios-keyboard-height, 268px)' : 'var(--home-indicator-h)';

  return (
    <AnimatePresence>
      {activeApp && (
        <motion.div
          key={activeApp}
          data-testid="app-window"
          initial={
            originTransform
              ? {
                  x: originTransform.x,
                  y: originTransform.y,
                  scaleX: originTransform.scaleX,
                  scaleY: originTransform.scaleY,
                  opacity: 1,
                  borderRadius: originTransform.radius
                }
              : { opacity: 0, scaleX: 0.94, scaleY: 0.94, y: 36 }
          }
          animate={{ x: 0, y: 0, scaleX: 1, scaleY: 1, opacity: 1, borderRadius: 0 }}
          exit={
            originTransform
              ? {
                  x: originTransform.x,
                  y: originTransform.y,
                  scaleX: originTransform.scaleX,
                  scaleY: originTransform.scaleY,
                  opacity: 0.6,
                  borderRadius: originTransform.radius
                }
              : { opacity: 0, scaleX: 0.93, scaleY: 0.93, y: 40 }
          }
          transition={IOS_SPRING_FAST}
          style={{ transformOrigin: '50% 50%' }}
          onPointerDown={handleEdgeDown}
          onPointerMove={handleEdgeMove}
          onPointerUp={finishEdge}
          onPointerCancel={finishEdge}
          className={`absolute inset-0 z-20 flex flex-col overflow-hidden pt-[var(--ios-statusbar-total,3.4rem)] ${
            isDark ? 'bg-black' : 'bg-zinc-100'
          }`}
        >
          <motion.div className="flex-1 min-h-0 flex flex-col" style={{ x: edgeX }}>
            <div
              className="flex-1 min-h-0 flex flex-col"
              style={{ paddingBottom: restingBottom }}
            >
              <PullToRefresh appName={appTitle} disabled={activeApp === 'camera'}>
                {renderActiveApp()}
              </PullToRefresh>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
