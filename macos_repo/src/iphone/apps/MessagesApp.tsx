import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Search, Send, Video, SquarePen } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';
import { sound } from '../utils/audioHaptics';
import { IOS_SPRING_FAST } from '../utils/motion';

interface Message {
  id: string;
  text: string;
  from: 'me' | 'them';
  time: string;
}

interface Thread {
  id: string;
  name: string;
  initials: string;
  gradient: string;
  snippet: string;
  time: string;
  unread: number;
  messages: Message[];
}

const SEED_THREADS: Thread[] = [
  {
    id: 'priya',
    name: 'Priya Menon',
    initials: 'PM',
    gradient: 'from-rose-400 to-pink-600',
    snippet: 'The RAG walkthrough deck is ready — sending it over tonight.',
    time: '2m',
    unread: 2,
    messages: [
      { id: 'p1', text: 'Can you share the RAG latency numbers before the sync?', from: 'them', time: '10:02 AM' },
      { id: 'p2', text: 'P95 is 65 ms on the hybrid retriever, 120 ms end-to-end with re-ranking.', from: 'me', time: '10:04 AM' },
      { id: 'p3', text: 'That is well inside our budget.', from: 'them', time: '10:05 AM' },
      { id: 'p4', text: 'The RAG walkthrough deck is ready — sending it over tonight.', from: 'them', time: '10:06 AM' }
    ]
  },
  {
    id: 'nvidia',
    name: 'NVIDIA University Recruiting',
    initials: 'NV',
    gradient: 'from-emerald-400 to-green-600',
    snippet: 'Your AI/ML Engineering interview is confirmed for Thursday.',
    time: '18m',
    unread: 1,
    messages: [
      { id: 'n1', text: 'Hi Abinash, your AI/ML Engineering interview is confirmed for Thursday, 3:30 PM IST.', from: 'them', time: '9:48 AM' },
      { id: 'n2', text: 'It will be a 45 minute systems + retrieval deep dive over Google Meet.', from: 'them', time: '9:49 AM' },
      { id: 'n3', text: 'Thanks — I will be there. Sending my project brief ahead of time.', from: 'me', time: '9:52 AM' }
    ]
  },
  {
    id: 'rahul',
    name: 'Rahul Verma',
    initials: 'RV',
    gradient: 'from-sky-400 to-blue-600',
    snippet: 'BM25 + dense fusion is green on the eval suite.',
    time: '42m',
    unread: 0,
    messages: [
      { id: 'r1', text: 'Pushed the fusion layer — BM25 + dense with RRF k=60.', from: 'them', time: '9:12 AM' },
      { id: 'r2', text: 'Context precision came out at 94.2% on the held-out set.', from: 'them', time: '9:13 AM' },
      { id: 'r3', text: 'That clears the bar. Let us freeze the index and benchmark p95.', from: 'me', time: '9:20 AM' },
      { id: 'r4', text: 'BM25 + dense fusion is green on the eval suite.', from: 'them', time: '9:21 AM' }
    ]
  },
  {
    id: 'aisha',
    name: 'Aisha Khan',
    initials: 'AK',
    gradient: 'from-violet-400 to-purple-600',
    snippet: 'FastMCP tool-calling demo landed — works offline with Ollama.',
    time: 'Yesterday',
    unread: 0,
    messages: [
      { id: 'a1', text: 'Your FastMCP demo is wild. It ran the whole profiling pipeline locally?', from: 'them', time: '6:40 PM' },
      { id: 'a2', text: 'Yes — stdio JSON-RPC into a ChromaDB query, no API keys needed.', from: 'me', time: '6:44 PM' },
      { id: 'a3', text: 'FastMCP tool-calling demo landed — works offline with Ollama.', from: 'them', time: '6:45 PM' }
    ]
  },
  {
    id: 'dad',
    name: 'Dad',
    initials: 'D',
    gradient: 'from-amber-400 to-orange-600',
    snippet: 'Call when you are free, no rush.',
    time: 'Mon',
    unread: 0,
    messages: [
      { id: 'd1', text: 'Call when you are free, no rush.', from: 'them', time: '8:15 PM' },
      { id: 'd2', text: 'Will do after this build wraps.', from: 'me', time: '8:44 PM' }
    ]
  }
];

const REPLIES = [
  'Got it — thanks!',
  'Perfect, that works for me.',
  'Sounds good. I will check and get back.',
  'Nice, that clears it up.',
  'Let us sync on this tomorrow morning.'
];

const Avatar: React.FC<{ initials: string; gradient: string; size?: number }> = ({ initials, gradient, size = 44 }) => (
  <div
    className={`rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center text-white font-semibold shrink-0`}
    style={{ width: size, height: size, fontSize: size * 0.34 }}
  >
    {initials}
  </div>
);

export const MessagesApp: React.FC = () => {
  const { theme, closeApp } = useOSStore();
  const isDark = theme === 'dark';

  const [threads, setThreads] = React.useState<Thread[]>(SEED_THREADS);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [draft, setDraft] = React.useState('');
  const [typing, setTyping] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const replyTimer = React.useRef<number | null>(null);

  React.useEffect(() => () => {
    if (replyTimer.current) window.clearTimeout(replyTimer.current);
  }, []);

  const active = threads.find((thread) => thread.id === activeId) || null;

  // Left-edge swipe pops the open conversation before it can leave the app.
  React.useEffect(() => {
    const onEdgeBack = (event: Event) => {
      if (!activeId) return;
      event.preventDefault();
      sound.tap();
      setActiveId(null);
    };
    window.addEventListener('ios:edge-back', onEdgeBack);
    return () => window.removeEventListener('ios:edge-back', onEdgeBack);
  }, [activeId]);

  React.useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [activeId, active?.messages.length, typing]);

  const openThread = (thread: Thread) => {
    sound.tap();
    setActiveId(thread.id);
    setThreads((prev) => prev.map((item) => (item.id === thread.id ? { ...item, unread: 0 } : item)));
  };

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    sound.tap();
    const time = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    setThreads((prev) =>
      prev.map((thread) =>
        thread.id === active.id
          ? {
              ...thread,
              snippet: text,
              time: 'now',
              messages: [...thread.messages, { id: `m-${Date.now()}`, text, from: 'me', time }]
            }
          : thread
      )
    );
    setDraft('');
    setTyping(true);
    replyTimer.current = window.setTimeout(() => {
      setTyping(false);
      const reply = REPLIES[Math.floor(Math.random() * REPLIES.length)];
      const replyTime = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
      setThreads((prev) =>
        prev.map((thread) =>
          thread.id === active.id
            ? {
                ...thread,
                snippet: reply,
                time: 'now',
                messages: [...thread.messages, { id: `m-${Date.now()}-r`, text: reply, from: 'them', time: replyTime }]
              }
            : thread
        )
      );
      sound.notificationPing();
    }, 1400);
  };

  const filtered = threads.filter(
    (thread) =>
      thread.name.toLowerCase().includes(query.toLowerCase()) ||
      thread.snippet.toLowerCase().includes(query.toLowerCase())
  );

  const surface = isDark ? 'bg-black text-white' : 'bg-white text-zinc-950';
  const muted = isDark ? 'text-zinc-400' : 'text-zinc-500';
  const divider = isDark ? 'border-white/10' : 'border-black/10';

  return (
    <div className={`flex-1 min-h-0 w-full flex flex-col overflow-hidden ${surface}`}>
      <AnimatePresence mode="wait" initial={false}>
        {active ? (
          <motion.div
            key={`thread-${active.id}`}
            initial={{ x: 56, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 56, opacity: 0 }}
            transition={IOS_SPRING_FAST}
            className="flex-1 min-h-0 flex flex-col"
            data-testid="messages-thread"
          >
            <div className={`shrink-0 flex items-center gap-2 px-2 py-2 border-b ${divider}`}>
              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  setActiveId(null);
                }}
                aria-label="Back to conversations"
                className="flex items-center text-[#0a84ff] active:opacity-60 transition-opacity"
              >
                <ChevronLeft className="w-6 h-6" strokeWidth={2.4} />
              </button>
              <div className="flex-1 flex flex-col items-center min-w-0">
                <Avatar initials={active.initials} gradient={active.gradient} size={30} />
                <span className="text-[11px] font-semibold truncate max-w-[190px] mt-0.5">{active.name}</span>
              </div>
              <button type="button" aria-label="FaceTime" className="w-8 h-8 flex items-center justify-center text-[#0a84ff] active:opacity-60">
                <Video className="w-5 h-5" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 py-3 space-y-1.5">
              <p className={`text-center text-[10px] font-medium ${muted}`}>iMessage</p>
              {active.messages.map((message) => (
                <div key={message.id} className={`flex ${message.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={IOS_SPRING_FAST}
                    className={`max-w-[76%] px-3 py-2 text-[13px] leading-snug ${
                      message.from === 'me'
                        ? 'bg-[#0a84ff] text-white rounded-[18px] rounded-br-[5px]'
                        : isDark
                          ? 'bg-[#26252a] text-white rounded-[18px] rounded-bl-[5px]'
                          : 'bg-[#e9e9eb] text-black rounded-[18px] rounded-bl-[5px]'
                    }`}
                  >
                    {message.text}
                    <span className={`block text-[9px] mt-0.5 ${message.from === 'me' ? 'text-white/70 text-right' : muted}`}>
                      {message.time}
                    </span>
                  </motion.div>
                </div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className={`px-3 py-2 rounded-[18px] rounded-bl-[5px] ${isDark ? 'bg-[#26252a]' : 'bg-[#e9e9eb]'}`}>
                    <span className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <motion.span
                          key={i}
                          className={`w-1.5 h-1.5 rounded-full ${isDark ? 'bg-white/60' : 'bg-black/40'}`}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.18 }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className={`shrink-0 flex items-end gap-2 px-2.5 py-2 border-t ${divider} pb-[calc(env(safe-area-inset-bottom,0px)+10px)]`}>
              <input
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') send();
                }}
                placeholder="iMessage"
                aria-label="Message"
                className={`flex-1 min-w-0 rounded-full border px-3.5 py-2 text-[13px] outline-none ${
                  isDark ? 'bg-[#1c1c1e] border-white/12 placeholder-white/35' : 'bg-zinc-100 border-black/10 placeholder-zinc-400'
                }`}
              />
              <button
                type="button"
                onClick={send}
                disabled={!draft.trim()}
                aria-label="Send message"
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                  draft.trim() ? 'bg-[#0a84ff] text-white active:scale-90' : isDark ? 'bg-white/12 text-white/30' : 'bg-black/10 text-black/30'
                }`}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 min-h-0 flex flex-col"
            data-testid="messages-list"
          >
            <div className="shrink-0 px-2 pt-1 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  closeApp();
                }}
                aria-label="Back to Home"
                className="w-9 h-9 flex items-center justify-center text-[#0a84ff] active:opacity-60 transition-opacity"
              >
                <ChevronLeft className="w-6 h-6" strokeWidth={2.4} />
              </button>
              <button
                type="button"
                aria-label="New message"
                className="w-9 h-9 flex items-center justify-center text-[#0a84ff] active:opacity-60 transition-opacity"
              >
                <SquarePen className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            <div className="shrink-0 px-3 pb-2">
              <h1 className="text-[28px] leading-none font-bold tracking-tight">Messages</h1>
              <p className={`text-[11px] mt-1 ${muted}`}>
                {threads.reduce((sum, thread) => sum + thread.unread, 0)} unread
              </p>
            </div>

            <div className="px-3 pb-2 shrink-0">
              <div className="relative">
                <Search className={`w-3.5 h-3.5 absolute left-3 top-2 ${muted}`} />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search"
                  aria-label="Search messages"
                  className={`w-full pl-8 pr-3 py-1.5 rounded-[10px] text-[13px] outline-none border ${
                    isDark ? 'bg-[#1c1c1e] border-white/10 placeholder-white/35' : 'bg-zinc-100 border-black/5 placeholder-zinc-500'
                  }`}
                />
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar">
              {filtered.map((thread) => (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => openThread(thread)}
                  className={`w-full text-left flex items-start gap-3 px-3 py-2.5 border-b ${divider} active:bg-white/5 transition-colors`}
                >
                  <Avatar initials={thread.initials} gradient={thread.gradient} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[14px] font-semibold truncate">{thread.name}</span>
                      <span className={`text-[10px] ml-auto shrink-0 ${muted}`}>{thread.time}</span>
                    </div>
                    <div className="flex items-start gap-1.5 mt-0.5">
                      <p className={`text-[12px] leading-snug ${muted}`} style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {thread.snippet}
                      </p>
                      {thread.unread > 0 && <span className="w-2 h-2 rounded-full bg-[#0a84ff] shrink-0 mt-1" />}
                    </div>
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className={`text-center text-[12px] py-10 ${muted}`}>No conversations</p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
