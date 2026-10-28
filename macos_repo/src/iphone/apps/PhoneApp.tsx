import React from 'react';
import { motion } from 'motion/react';
import {
  Star,
  Clock,
  Users,
  Delete,
  Phone,
  PhoneOff,
  Mic,
  MicOff,
  Volume2,
  Plus,
  UserRound
} from 'lucide-react';
import { useOSStore } from '../store/useOSStore';
import { sound } from '../utils/audioHaptics';

type Tab = 'favorites' | 'recents' | 'contacts' | 'keypad';

interface Person {
  id: string;
  name: string;
  detail: string;
  color: string;
  favorite?: boolean;
  missed?: boolean;
}

const PEOPLE: Person[] = [
  { id: 'priya', name: 'Priya Menon', detail: 'mobile', color: 'from-rose-400 to-pink-600', favorite: true },
  { id: 'rahul', name: 'Rahul Verma', detail: 'mobile', color: 'from-sky-400 to-blue-600', favorite: true },
  { id: 'nvidia', name: 'NVIDIA Recruiting', detail: 'work', color: 'from-emerald-400 to-green-600', favorite: true },
  { id: 'aisha', name: 'Aisha Khan', detail: 'mobile', color: 'from-violet-400 to-purple-600' },
  { id: 'dad', name: 'Dad', detail: 'mobile', color: 'from-amber-400 to-orange-600' }
];

const RECENTS = [
  { id: 'nvidia', name: 'NVIDIA Recruiting', when: '9:48 AM', type: 'Incoming' },
  { id: 'priya', name: 'Priya Menon', when: 'Yesterday', type: 'Outgoing' },
  { id: 'unknown', name: 'Unknown', when: 'Yesterday', type: 'Missed', missed: true },
  { id: 'rahul', name: 'Rahul Verma', when: 'Monday', type: 'Incoming' }
];

const formatElapsed = (ms: number) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
};

const KeypadKey: React.FC<{ digit: string; letters?: string; onPress: (digit: string) => void }> = ({
  digit,
  letters,
  onPress
}) => (
  <motion.button
    type="button"
    whileTap={{ scale: 0.94 }}
    transition={{ type: 'spring', stiffness: 520, damping: 30, mass: 0.6 }}
    onClick={() => onPress(digit)}
    data-testid={`phone-key-${digit === '*' ? 'star' : digit === '#' ? 'hash' : digit}`}
    className="w-[72px] h-[72px] rounded-full bg-white/10 active:bg-white/20 flex flex-col items-center justify-center"
  >
    <span className="text-[30px] leading-none font-light text-white">{digit}</span>
    {letters && <span className="text-[9px] tracking-[0.16em] text-white/45 mt-0.5">{letters}</span>}
  </motion.button>
);

export const PhoneApp: React.FC = () => {
  const { startCall, endCall, activeApp } = useOSStore();
  const [tab, setTab] = React.useState<Tab>('keypad');
  const [number, setNumber] = React.useState('');
  const [inCall, setInCall] = React.useState<string | null>(null);
  const [callStart, setCallStart] = React.useState(0);
  const [muted, setMuted] = React.useState(false);
  const [speaker, setSpeaker] = React.useState(false);
  const [now, setNow] = React.useState(Date.now());

  React.useEffect(() => {
    if (!inCall) return;
    const id = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(id);
  }, [inCall]);

  React.useEffect(() => {
    if (!activeApp) setInCall(null);
  }, [activeApp]);

  const dial = (contact: string) => {
    sound.tap();
    setInCall(contact);
    setCallStart(Date.now());
    setMuted(false);
    setSpeaker(false);
    startCall(contact);
  };

  const hangUp = () => {
    sound.tap();
    setInCall(null);
    endCall();
  };

  const press = (digit: string) => {
    sound.tap();
    setNumber((prev) => (prev.length < 14 ? prev + digit : prev));
  };

  const tabs: { id: Tab; label: string; Icon: React.FC<{ className?: string }> }[] = [
    { id: 'favorites', label: 'Favorites', Icon: Star },
    { id: 'recents', label: 'Recents', Icon: Clock },
    { id: 'contacts', label: 'Contacts', Icon: Users },
    { id: 'keypad', label: 'Keypad', Icon: Phone }
  ];

  if (inCall) {
    return (
      <div className="flex-1 min-h-0 w-full flex flex-col bg-gradient-to-b from-zinc-900 to-black text-white px-5" data-testid="phone-in-call">
        <div className="flex-1 flex flex-col items-center justify-start pt-6">
          <div className="w-[86px] h-[86px] rounded-full bg-gradient-to-br from-emerald-400 to-green-700 flex items-center justify-center text-[30px] font-semibold shadow-[0_14px_32px_rgba(0,0,0,0.45)]">
            {inCall.slice(0, 2).toUpperCase()}
          </div>
          <div className="text-[24px] font-medium mt-3 text-center">{inCall}</div>
          <div className="text-[13px] text-emerald-300/80 tabular-nums mt-1">
            {formatElapsed(now - callStart)}
          </div>
          <p className="text-[10px] text-white/35 mt-2">Cellular · HD Voice</p>
        </div>

        <div className="grid grid-cols-3 gap-y-5 pb-2">
          <button
            type="button"
            onClick={() => {
              sound.tap();
              setMuted((value) => !value);
            }}
            className="flex flex-col items-center gap-1.5"
            aria-pressed={muted}
          >
            <span className={`w-[62px] h-[62px] rounded-full flex items-center justify-center ${muted ? 'bg-white text-black' : 'bg-white/12 text-white'}`}>
              {muted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
            </span>
            <span className="text-[10px] text-white/70">Mute</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sound.tap();
              setSpeaker((value) => !value);
            }}
            className="flex flex-col items-center gap-1.5"
            aria-pressed={speaker}
          >
            <span className={`w-[62px] h-[62px] rounded-full flex items-center justify-center ${speaker ? 'bg-white text-black' : 'bg-white/12 text-white'}`}>
              <Volume2 className="w-6 h-6" />
            </span>
            <span className="text-[10px] text-white/70">Speaker</span>
          </button>
          <button type="button" onClick={() => sound.tap()} className="flex flex-col items-center gap-1.5">
            <span className="w-[62px] h-[62px] rounded-full bg-white/12 flex items-center justify-center">
              <Plus className="w-6 h-6" />
            </span>
            <span className="text-[10px] text-white/70">Add Call</span>
          </button>
          <button type="button" onClick={() => sound.tap()} className="flex flex-col items-center gap-1.5">
            <span className="w-[62px] h-[62px] rounded-full bg-white/12 flex items-center justify-center">
              <UserRound className="w-6 h-6" />
            </span>
            <span className="text-[10px] text-white/70">Contacts</span>
          </button>
          <button type="button" onClick={() => sound.tap()} className="flex flex-col items-center gap-1.5">
            <span className="w-[62px] h-[62px] rounded-full bg-white/12 flex items-center justify-center text-[11px] font-medium">
              *#
            </span>
            <span className="text-[10px] text-white/70">Keypad</span>
          </button>
          <button type="button" onClick={() => sound.tap()} className="flex flex-col items-center gap-1.5">
            <span className="w-[62px] h-[62px] rounded-full bg-white/12 flex items-center justify-center text-[11px] font-medium">
              HD
            </span>
            <span className="text-[10px] text-white/70">Audio</span>
          </button>
        </div>

        <div className="flex justify-center pb-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={hangUp}
            data-testid="phone-end-call"
            className="w-[68px] h-[68px] rounded-full bg-[#ff3b30] flex items-center justify-center shadow-lg"
            aria-label="End call"
          >
            <PhoneOff className="w-7 h-7 text-white" />
          </motion.button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col bg-black text-white overflow-hidden" data-testid="phone-app">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-3 pt-1 pb-2">
        <h1 className="text-[32px] leading-none font-bold px-1 mb-3">{tabs.find((item) => item.id === tab)?.label}</h1>

        {tab === 'favorites' && (
          <div>
            {PEOPLE.filter((person) => person.favorite).map((person) => (
              <div key={person.id} className="flex items-center gap-3 py-2.5 border-b border-white/8">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${person.color} flex items-center justify-center text-[13px] font-semibold`}>
                  {person.name.slice(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] flex items-center gap-1.5">
                    <Star className="w-3.5 h-3.5 fill-[#ffd60a] text-[#ffd60a]" />
                    <span className="truncate">{person.name}</span>
                  </div>
                  <div className="text-[11px] text-white/40">{person.detail}</div>
                </div>
                <button
                  type="button"
                  onClick={() => dial(person.name)}
                  aria-label={`Call ${person.name}`}
                  className="w-9 h-9 rounded-full bg-[#30d158]/20 text-[#30d158] flex items-center justify-center"
                >
                  <Phone className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {tab === 'recents' && (
          <div>
            {RECENTS.map((recent, index) => (
              <button
                key={`${recent.id}-${index}`}
                type="button"
                onClick={() => dial(recent.name)}
                className="w-full text-left flex items-center gap-3 py-2.5 border-b border-white/8"
              >
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone className={`w-4 h-4 ${recent.missed ? 'text-[#ff453a]' : 'text-white/70'}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`text-[15px] truncate ${recent.missed ? 'text-[#ff453a]' : ''}`}>{recent.name}</div>
                  <div className="text-[11px] text-white/40">
                    {recent.type} · {recent.when}
                  </div>
                </div>
                <span className="text-[11px] text-white/35">Cellular</span>
              </button>
            ))}
          </div>
        )}

        {tab === 'contacts' && (
          <div>
            {PEOPLE.map((person) => (
              <button
                key={person.id}
                type="button"
                onClick={() => dial(person.name)}
                className="w-full text-left flex items-center gap-3 py-2.5 border-b border-white/8"
              >
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${person.color} flex items-center justify-center text-[12px] font-semibold`}>
                  {person.name.slice(0, 1)}
                </div>
                <span className="text-[15px] flex-1 truncate">{person.name}</span>
                <span className="text-[10px] text-white/35 uppercase tracking-wide">{person.detail}</span>
              </button>
            ))}
          </div>
        )}

        {tab === 'keypad' && (
          <div className="flex flex-col items-center">
            <div className="h-[44px] text-[30px] font-light tabular-nums tracking-wide text-white/95" data-testid="phone-number">
              {number || '\u00A0'}
            </div>
            <div className="grid grid-cols-3 gap-x-5 gap-y-2.5 mt-2">
              {[
                ['1', ''], ['2', 'ABC'], ['3', 'DEF'],
                ['4', 'GHI'], ['5', 'JKL'], ['6', 'MNO'],
                ['7', 'PQRS'], ['8', 'TUV'], ['9', 'WXYZ'],
                ['*', ''], ['0', '+'], ['#', '']
              ].map(([digit, letters]) => (
                <KeypadKey key={digit} digit={digit} letters={letters} onPress={press} />
              ))}
            </div>
            <div className="w-full flex items-center justify-center relative mt-4">
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => dial(number || 'Unknown')}
                disabled={!number}
                data-testid="phone-call"
                className={`w-[68px] h-[68px] rounded-full flex items-center justify-center ${
                  number ? 'bg-[#30d158]' : 'bg-white/12'
                }`}
                aria-label="Call"
              >
                <Phone className="w-7 h-7 text-white" />
              </motion.button>
              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  setNumber((prev) => prev.slice(0, -1));
                }}
                aria-label="Delete digit"
                className="absolute right-1 w-10 h-10 flex items-center justify-center text-white/60"
              >
                <Delete className="w-6 h-6" />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-white/10 bg-[#131315]/95 px-1 pt-1.5 pb-1 flex items-stretch justify-around">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            data-testid={`phone-tab-${id}`}
            onClick={() => {
              sound.tap();
              setTab(id);
            }}
            className={`flex-1 flex flex-col items-center gap-1 py-1 ${tab === id ? 'text-[#30d158]' : 'text-white/45'}`}
            aria-current={tab === id}
          >
            <Icon className="w-[21px] h-[21px]" />
            <span className="text-[9px] font-medium">{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};
