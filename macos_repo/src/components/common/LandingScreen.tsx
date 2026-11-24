import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { Swash } from '../ui/Swash';
import { sound } from '../../utils/audioHaptics';
import { useDevice } from '../../context/DeviceContext';
import { setOSState } from '../../iphone/store/useOSStore';

// Below-the-fold landing sections load in a separate chunk so the hero and
// navigation stay in the smallest possible initial bundle.
const LandingSections = lazy(() => import('./LandingSections').then((m) => ({ default: m.LandingSections })));

interface LandingScreenProps {
  onExplore: (destination?: LandingDestination) => void;
  onResume?: () => void;
  showSystemHud?: boolean;
}

export type LandingDestination = 'home' | 'about' | 'work' | 'expertise' | 'contact';

// Locally optimized WebP portrait (192px + 384px @2x) served from this origin.
const PROFILE_IMAGE_192 = '/assets/images/abinash-profile-192.webp';
const PROFILE_IMAGE_384 = '/assets/images/abinash-profile-384.webp';
const profileImageSrcSet = `${PROFILE_IMAGE_192} 1x, ${PROFILE_IMAGE_384} 2x`;

const PortraitImage: React.FC<{ sizes: string }> = ({ sizes }) => (
  <img
    src={PROFILE_IMAGE_192}
    srcSet={profileImageSrcSet}
    sizes={sizes}
    alt="Abinash Swain, AI and machine learning developer"
    width="192"
    height="192"
    loading="eager"
    fetchPriority="high"
    decoding="async"
    referrerPolicy="no-referrer"
    onError={(event) => {
      const image = event.currentTarget;
      if (!image.dataset.fallbackApplied) {
        image.dataset.fallbackApplied = 'true';
        image.removeAttribute('srcSet');
        image.src = 'https://avatars.githubusercontent.com/u/188182157?v=4';
      }
    }}
  />
);

export const LandingScreen: React.FC<LandingScreenProps> = ({ onExplore, showSystemHud = false }) => {
  const { setTheme } = useDevice();
  const landingRef = useRef<HTMLDivElement>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<LandingDestination>('home');
  const [isLeaving, setIsLeaving] = useState(false);
  // The landing page opens on the aurora mesh by default; Day/Night only
  // changes the landing surface (the OS theme still follows the buttons).
  const [landingTheme, setLandingTheme] = useState<'day' | 'night'>('day');
  const transitionTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const syncVisibility = () => {
      landingRef.current?.classList.toggle('portfolio-landing--paused', document.hidden);
    };
    document.addEventListener('visibilitychange', syncVisibility, { passive: true });
    syncVisibility();
    return () => document.removeEventListener('visibilitychange', syncVisibility);
  }, []);

  // Pause the ambient mesh animation while the page is being scrolled, so the
  // compositor is not also driving an animated full-screen gradient.
  useEffect(() => {
    let idleTimer: number | null = null;
    const root = document.documentElement;
    const onScroll = () => {
      root.classList.add('portfolio-landing-scrolling');
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(() => {
        root.classList.remove('portfolio-landing-scrolling');
        idleTimer = null;
      }, 160);
    };
    const listenerOptions = { passive: true, capture: true } as const;
    window.addEventListener('scroll', onScroll, listenerOptions);
    return () => {
      window.removeEventListener('scroll', onScroll, listenerOptions);
      if (idleTimer !== null) window.clearTimeout(idleTimer);
      root.classList.remove('portfolio-landing-scrolling');
    };
  }, []);

  const navItems = [
    { id: 'home' as LandingDestination, label: 'Home' },
    { id: 'about' as LandingDestination, label: 'About' },
    { id: 'work' as LandingDestination, label: 'Work' },
    { id: 'expertise' as LandingDestination, label: 'Expertise' },
    { id: 'contact' as LandingDestination, label: 'Contact' },
  ];

  const navigateTo = (destination: LandingDestination) => {
    setActiveNav(destination);
    let attempts = 0;
    const scrollToTarget = () => {
      const target = landingRef.current?.querySelector<HTMLElement>(`#${destination}`);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      if (attempts < 20) {
        attempts += 1;
        window.setTimeout(scrollToTarget, 50);
      }
    };
    scrollToTarget();
    setMobileMenuOpen(false);
  };

  const enterPortfolio = (destination: LandingDestination = 'work') => {
    if (isLeaving) return;
    sound.landingOpenChime();
    setActiveNav(destination);
    setIsLeaving(true);
    transitionTimerRef.current = window.setTimeout(() => onExplore(destination), 420);
  };

  const applyTheme = (theme: 'day' | 'night') => {
    setTheme(theme === 'day' ? 'light' : 'dark');
    setLandingTheme(theme);
    setOSState({ theme: theme === 'day' ? 'light' : 'dark' });
  };

  return (
    <div ref={landingRef} className={`portfolio-landing portfolio-landing--${landingTheme}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="portfolio-header">
        <nav className="portfolio-nav" aria-label="Main">
          <a className="portfolio-brand" href="#home" onClick={(e) => { e.preventDefault(); navigateTo('home'); }}><Swash>Abinash Swain</Swash></a>

          <div className="portfolio-desktop-links">
            {navItems.map((item) => (
              <a
                className={activeNav === item.id ? 'active' : ''}
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => { e.preventDefault(); navigateTo(item.id); }}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="portfolio-nav-actions">
            {showSystemHud ? (
              <div className="portfolio-mode-toggle" role="group" aria-label="Landing page theme">
                <button
                  className={`portfolio-mode-button ${landingTheme === 'day' ? 'active' : ''}`}
                  aria-pressed={landingTheme === 'day'}
                  onClick={() => applyTheme('day')}
                >
                  <Sun size={14} />
                  <span>Day</span>
                </button>
                <button
                  className={`portfolio-mode-button ${landingTheme === 'night' ? 'active' : ''}`}
                  aria-pressed={landingTheme === 'night'}
                  onClick={() => applyTheme('night')}
                >
                  <Moon size={14} />
                  <span>Night</span>
                </button>
              </div>
            ) : (
              <div className="portfolio-mode-toggle portfolio-mobile-mode-toggle" role="group" aria-label="Landing page theme">
                <button
                  className={`portfolio-mode-button ${landingTheme === 'day' ? 'active' : ''}`}
                  aria-label="Use day theme"
                  aria-pressed={landingTheme === 'day'}
                  onClick={() => applyTheme('day')}
                >
                  <Sun size={13} />
                </button>
                <button
                  className={`portfolio-mode-button ${landingTheme === 'night' ? 'active' : ''}`}
                  aria-label="Use night theme"
                  aria-pressed={landingTheme === 'night'}
                  onClick={() => applyTheme('night')}
                >
                  <Moon size={13} />
                </button>
              </div>
            )}
            <button className="portfolio-enter" onClick={() => enterPortfolio('work')}>Enter portfolio</button>
            <button
              className="portfolio-menu-button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-controls="mobile-navigation"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <nav id="mobile-navigation" className="portfolio-mobile-menu portfolio-mobile-menu--enter" aria-label="Portfolio navigation">
            <button className="portfolio-mobile-close" aria-label="Close navigation menu" onClick={() => setMobileMenuOpen(false)}><X size={22} /></button>
            <div className="portfolio-mobile-links">
              <p className="portfolio-eyebrow">Navigate</p>
              {navItems.map((item, index) => (
                <a key={item.id} href={`#${item.id}`} onClick={(e) => { e.preventDefault(); navigateTo(item.id); }}>
                  <span className="portfolio-mobile-index">{String(index + 1).padStart(2, '0')}</span>
                  <span>{item.label}</span>
                </a>
              ))}
              <button className="portfolio-mobile-enter" onClick={() => enterPortfolio('work')}>
                <span>Enter portfolio</span>
                <ArrowDown size={17} />
              </button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="portfolio-main">
        <section id="home" className="portfolio-hero">
          <div className="portfolio-hero-copy">
            {!showSystemHud && (
              <figure className="portfolio-portrait portfolio-portrait--compact">
                <PortraitImage sizes="96px" />
              </figure>
            )}

            <p className="portfolio-eyebrow">AI/ML developer · RAG, LLMs, MCP &amp; data analytics</p>
            <h1><Swash scale="display" initial>Abinash Swain</Swash></h1>
            <p className="portfolio-hero-lead">I build AI systems that actually ship — from messy data to tools people can use.</p>
            <p className="portfolio-hero-description">
              Right now that means local RAG, document AI, MCP agents, and classic ML.
              I care more about grounded answers and measurable results than flashy demos.
            </p>

            <div className="portfolio-hero-actions">
              <a className="portfolio-button portfolio-button--primary" href="#work" onClick={(event) => { event.preventDefault(); enterPortfolio('work'); }}>
                <span>Enter portfolio</span>
                <ArrowDown size={16} />
              </a>
              <a className="portfolio-button portfolio-button--secondary" href="/Abinash-Swain-Resume.pdf" download aria-label="Download Abinash Swain's resume (PDF)">
                <Download size={16} />
                <span>Résumé</span>
              </a>
            </div>

            <div className="portfolio-hero-links">
              <a aria-label="Visit Abinash Swain's GitHub profile" target="_blank" rel="noreferrer" href={portfolioData.github}>
                <Github size={15} />GitHub<ArrowUpRight size={13} />
              </a>
              <a aria-label="Visit Abinash Swain's LinkedIn profile" target="_blank" rel="noreferrer" href={portfolioData.linkedin}>
                <Linkedin size={15} />LinkedIn<ArrowUpRight size={13} />
              </a>
              <a aria-label="Email Abinash Swain" href={`mailto:${portfolioData.email}`}>
                <Mail size={15} />Email
              </a>
            </div>

            <p className="portfolio-availability">
              {portfolioData.availabilityStatus}
            </p>
          </div>

          {showSystemHud && (
            <aside className="portfolio-hero-sheet" aria-label="Profile at a glance">
              <figure className="portfolio-portrait">
                <PortraitImage sizes="320px" />
              </figure>
              <dl className="portfolio-factlist">
                <div>
                  <dt>Based in</dt>
                  <dd>{portfolioData.location}</dd>
                </div>
                <div>
                  <dt>Studying</dt>
                  <dd>B.Tech CSE — AI &amp; ML<span>{portfolioData.college}</span></dd>
                </div>
                <div>
                  <dt>Experience</dt>
                  <dd>{portfolioData.experience[0]?.role}<span>{portfolioData.experience[0]?.company} · {portfolioData.experience[0]?.period}</span></dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>LLMs, RAG, MCP agents, machine learning, analytics</dd>
                </div>
              </dl>
            </aside>
          )}
        </section>

        <Suspense fallback={null}>
          <LandingSections />
        </Suspense>
      </main>

      <footer className="portfolio-footer">
        <div className="portfolio-footer-inner">
          <div>
            <span className="portfolio-footer-name"><Swash>Abinash Swain</Swash></span>
            <span className="portfolio-footer-role">AI/ML Developer · RAG · LLMs · MCP · Data Analytics</span>
          </div>
          <div className="portfolio-footer-links">
            <a href={portfolioData.github} target="_blank" rel="noreferrer" aria-label="Visit Abinash Swain's GitHub profile">GitHub</a>
            <a href={portfolioData.linkedin} target="_blank" rel="noreferrer" aria-label="Visit Abinash Swain's LinkedIn profile">LinkedIn</a>
            <a href={`mailto:${portfolioData.email}`} aria-label={`Email Abinash Swain at ${portfolioData.email}`}>Email</a>
          </div>
          <span className="portfolio-footer-copy">© 2026 Abinash Swain</span>
        </div>
      </footer>
    </div>
  );
};
