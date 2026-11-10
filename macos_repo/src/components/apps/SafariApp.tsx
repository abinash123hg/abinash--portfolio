import React, { useState } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCw, 
  Share2, 
  Lock, 
  Search, 
  ExternalLink, 
  FileSpreadsheet, 
  TrendingUp, 
  ScanText, 
  PenTool, 
  Github, 
  Linkedin, 
  Globe 
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import { sound } from '../../utils/audioHaptics';

interface Bookmark {
  title: string;
  url: string;
  category: string;
  icon: any;
  color: string;
  description: string;
}

const PROJECT_BOOKMARK_ICONS = [FileSpreadsheet, ScanText, PenTool];

const BOOKMARKS: Bookmark[] = [
  ...portfolioData.projects.map((project, index) => ({
    title: project.title,
    url: project.githubUrl ?? portfolioData.github,
    category: project.category,
    icon: PROJECT_BOOKMARK_ICONS[index % PROJECT_BOOKMARK_ICONS.length],
    color: project.color ?? '#3b82f6',
    description: project.subtitle
  })),
  {
    title: 'Abinash Swain GitHub',
    url: 'https://github.com/abinash123hg',
    category: 'Open Source',
    icon: Github,
    color: '#a855f7',
    description: 'Machine learning repositories, Jupyter notebooks, and data analysis pipelines.'
  },
  {
    title: 'Abinash Swain LinkedIn',
    url: 'https://www.linkedin.com/in/abinash-swain-a941a3330',
    category: 'Professional Network',
    icon: Linkedin,
    color: '#0284c7',
    description: 'Connect with Abinash for AI/ML engineering and data analyst opportunities.'
  }
];

type View =
  | { kind: 'page'; bookmark: Bookmark }
  | { kind: 'search'; query: string; hits: Bookmark[] };

const siteKey = (url: string) => {
  try {
    const u = new URL(url);
    return `${u.hostname.replace(/^www\./, '')}${u.pathname.replace(/\/+$/, '')}`;
  } catch {
    return '';
  }
};

// Anything that does not parse to a dotted host is a search, not an address.
const parseAddress = (raw: string) => {
  const candidate = /^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    const u = new URL(candidate);
    if (!/^(localhost|\d{1,3}(\.\d{1,3}){3}|[a-z0-9-]+\.[a-z]{2,})$/i.test(u.hostname)) return null;
    return u;
  } catch {
    return null;
  }
};

const searchHits = (query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return BOOKMARKS.filter(bm =>
    `${bm.title} ${bm.category} ${bm.description} ${bm.url}`.toLowerCase().includes(q)
  );
};

const bookmarkForHost = (url: string): Bookmark => ({
  title: url.replace(/^https?:\/\//, '').replace(/^www\./, '').split('/')[0],
  url,
  category: 'External Site',
  icon: Globe,
  color: '#64748b',
  description: 'Outside the bookmarked portfolio set. Launch opens it in a real browser tab.'
});

export const SafariApp: React.FC = () => {
  const [currentUrl, setCurrentUrl] = useState<string>(BOOKMARKS[0].url);
  const [inputUrl, setInputUrl] = useState<string>(BOOKMARKS[0].url);
  const [view, setView] = useState<View>({ kind: 'page', bookmark: BOOKMARKS[0] });

  const page = view.kind === 'page' ? view.bookmark : null;

  const handleNavigate = (bm: Bookmark) => {
    sound.tap();
    setView({ kind: 'page', bookmark: bm });
    setCurrentUrl(bm.url);
    setInputUrl(bm.url);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sound.tap();
    const raw = inputUrl.trim();
    if (!raw) { setInputUrl(currentUrl); return; }

    const address = parseAddress(raw);
    if (address) {
      const target = address.href.replace(/\/+$/, '');
      const known = BOOKMARKS.find(bm => siteKey(bm.url) === siteKey(target));
      const bm = known ?? bookmarkForHost(target);
      setView({ kind: 'page', bookmark: bm });
      setCurrentUrl(bm.url);
      setInputUrl(bm.url);
      return;
    }

    const query = raw.replace(/^https?:\/\//i, '');
    setView({ kind: 'search', query, hits: searchHits(query) });
    setCurrentUrl(`https://www.google.com/search?q=${encodeURIComponent(query)}`);
  };

  return (
    <div className="h-full w-full flex flex-col bg-neutral-950/90 text-neutral-100 overflow-hidden select-text">
      {/* Safari Navigation Bar */}
      <div className="p-2 sm:p-3 border-b border-neutral-800 bg-neutral-900/60 flex items-center gap-2 sm:gap-3 shrink-0">
        <div className="flex items-center gap-1 text-neutral-400">
          <button className="p-1 rounded-md hover:bg-neutral-800 text-neutral-500 cursor-not-allowed">
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button className="p-1 rounded-md hover:bg-neutral-800 text-neutral-500 cursor-not-allowed">
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => sound.tap()} 
            className="p-1 rounded-md hover:bg-neutral-800 hover:text-white cursor-pointer"
          >
            <RotateCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* URL Input Bar */}
        <form onSubmit={handleFormSubmit} className="flex-1 max-w-xl mx-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-neutral-950/80 border border-neutral-800 text-xs focus-within:border-cyan-500 transition-colors">
            <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
            <input
              type="text"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              className="w-full bg-transparent text-neutral-200 focus:outline-none font-mono text-[11px]"
            />
          </div>
        </form>

        <a
          href={currentUrl}
          target="_blank"
          rel="noreferrer"
          className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors flex items-center gap-1 text-xs"
          title="Open in new window"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Launch</span>
        </a>
      </div>

      {/* Bookmarks Strip */}
      <div className="flex items-center gap-2 px-3 py-2 border-b border-neutral-800/80 bg-neutral-900/30 overflow-x-auto shrink-0">
        <span className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider pl-1">Bookmarks:</span>
        {BOOKMARKS.map((bm) => {
          const isCurrent = page?.title === bm.title;
          const Icon = bm.icon;
          return (
            <button
              key={bm.title}
              onClick={() => handleNavigate(bm)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer border ${
                isCurrent
                  ? 'bg-neutral-800 text-white border-cyan-500/50 shadow-xs'
                  : 'bg-neutral-900/60 text-neutral-400 border-neutral-800 hover:text-neutral-200'
              }`}
            >
              <Icon className="w-3 h-3" style={{ color: bm.color }} />
              <span>{bm.title.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      {/* Safari Viewport */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto flex flex-col items-center justify-center text-center space-y-5">
        {view.kind === 'search' ? (
          <div className="w-full max-w-md space-y-3 text-left">
            <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
              Results for “{view.query}”
            </div>
            {view.hits.length === 0 ? (
              <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-xs text-neutral-300">
                No bookmark in this portfolio mentions “{view.query}”.
              </div>
            ) : (
              view.hits.map(bm => (
                <button
                  key={bm.title}
                  onClick={() => handleNavigate(bm)}
                  className="w-full text-left p-3.5 rounded-xl bg-neutral-900/70 border border-neutral-800 hover:border-cyan-500/60 transition-colors cursor-pointer space-y-1"
                >
                  <div className="flex items-center gap-2">
                    {React.createElement(bm.icon, { className: 'w-4 h-4', style: { color: bm.color } })}
                    <span className="text-xs font-bold text-white">{bm.title}</span>
                  </div>
                  <div className="text-[11px] text-neutral-400 leading-relaxed">{bm.description}</div>
                  <div className="text-[10px] font-mono text-cyan-300 break-all">{bm.url}</div>
                </button>
              ))
            )}
            <a
              href={currentUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[11px] font-medium text-cyan-300 hover:text-cyan-200 underline cursor-pointer"
            >
              <Search className="w-3 h-3" />
              Search the live web for “{view.query}”
            </a>
          </div>
        ) : (
          <>
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-xl"
              style={{ backgroundColor: `${view.bookmark.color}20`, color: view.bookmark.color }}
            >
              {React.createElement(view.bookmark.icon, { className: 'w-8 h-8' })}
            </div>

            <div className="max-w-md space-y-1.5">
              <div className="text-xs font-semibold text-cyan-400 uppercase tracking-wider">{view.bookmark.category}</div>
              <h2 className="text-xl font-bold text-white">{view.bookmark.title}</h2>
              <p className="text-xs text-neutral-300 leading-relaxed font-normal">{view.bookmark.description}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 max-w-sm w-full text-xs font-mono text-cyan-300 break-all">
              {view.bookmark.url}
            </div>

            <a
              href={view.bookmark.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-neutral-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              <ExternalLink className="w-4 h-4" />
              Open Live App in Dedicated Tab
            </a>
          </>
        )}
      </div>
    </div>
  );
};
