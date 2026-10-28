import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Mic, Navigation, X, Car, Footprints, Bike } from 'lucide-react';
import { sound } from '../utils/audioHaptics';
import { IOS_SPRING } from '../utils/motion';

interface Place {
  id: string;
  name: string;
  address: string;
  x: number;
  y: number;
  color: string;
}

const PLACES: Place[] = [
  { id: 'home', name: 'Home', address: 'Koramangala 5th Block, Bengaluru', x: 176, y: 306, color: '#0a84ff' },
  { id: 'cutm', name: 'CUTM Campus', address: 'Bhubaneswar, Odisha', x: 282, y: 176, color: '#ff9f0a' },
  { id: 'nvidia', name: 'NVIDIA Office', address: 'Outer Ring Road, Bengaluru', x: 96, y: 214, color: '#30d158' },
  { id: 'cafe', name: 'Third Wave Coffee', address: '100 Feet Road, Indiranagar', x: 248, y: 392, color: '#bf5af2' }
];

const CATEGORIES = ['Food', 'Petrol', 'Parking', 'Coffee', 'Hotels'];

export const MapsApp: React.FC = () => {
  const [selected, setSelected] = React.useState<Place | null>(PLACES[0]);
  const [route, setRoute] = React.useState(false);
  const [query, setQuery] = React.useState('');

  const matches = query.trim()
    ? PLACES.filter((place) => place.name.toLowerCase().includes(query.trim().toLowerCase()))
    : [];

  return (
    <div className="flex-1 min-h-0 w-full relative overflow-hidden bg-[#15181d] text-white" data-testid="maps-app">
      {/* Stylised dark map. Original vector artwork — no provider tiles. */}
      <svg viewBox="0 0 393 620" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" aria-hidden>
        <rect width="393" height="620" fill="#181b20" />
        <path d="M0 420 Q90 350 180 410 T393 360 L393 620 L0 620 Z" fill="#15222b" />
        <path d="M250 0 Q300 80 250 170 T320 330 L393 300 L393 0 Z" fill="#1a2a20" />
        <path d="M40 60 Q120 20 170 90 T120 220 Q60 250 40 180 Z" fill="#1a251c" />
        <g stroke="#2c3138" strokeWidth="22" strokeLinecap="round" fill="none">
          <path d="M-20 150 L420 120" />
          <path d="M118 -20 L150 640" />
          <path d="M-20 470 L420 440" />
          <path d="M300 -20 L280 640" />
        </g>
        <g stroke="#363c45" strokeWidth="11" strokeLinecap="round" fill="none">
          <path d="M-20 260 L420 240" />
          <path d="M-20 360 L420 340" />
          <path d="M200 -20 L210 640" />
          <path d="M60 -20 L80 640" />
        </g>
        <g stroke="#5a4a26" strokeWidth="6" strokeLinecap="round" fill="none">
          <path d="M-20 200 L420 180" />
        </g>
        <g fill="#7d8794" fontFamily="-apple-system, system-ui, sans-serif" fontSize="9" letterSpacing="0.6">
          <text x="310" y="150">HAL Airport Rd</text>
          <text x="140" y="330" transform="rotate(87 140 330)">80 Feet Rd</text>
          <text x="20" y="250">Outer Ring Rd</text>
          <text x="240" y="470" transform="rotate(-4 240 470)">Indiranagar</text>
          <text x="70" y="90" transform="rotate(-14 70 90)">Cubbon Park</text>
          <text x="290" y="250">Domlur</text>
        </g>
        {route && selected && (
          <path
            d={`M${PLACES[0].x} ${PLACES[0].y} C ${PLACES[0].x + 40} ${PLACES[0].y - 60}, ${selected.x - 60} ${selected.y + 40}, ${selected.x} ${selected.y}`}
            fill="none"
            stroke="#0a84ff"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1 9"
          />
        )}
        <circle cx="176" cy="306" r="18" fill="#0a84ff" opacity="0.18" />
        <circle cx="176" cy="306" r="7" fill="#0a84ff" stroke="#fff" strokeWidth="2.5" />
      </svg>

      <div className="absolute inset-x-0 top-0 pt-1 px-3">
        <div className="h-[42px] rounded-[12px] bg-[#1c1c1e]/92 backdrop-blur-xl border border-white/10 flex items-center gap-2 px-3 shadow-lg">
          <Search className="w-4 h-4 text-white/45" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Maps"
            aria-label="Search Maps"
            className="flex-1 bg-transparent outline-none text-[14px] text-white placeholder:text-white/40"
          />
          <Mic className="w-4 h-4 text-white/45" />
        </div>
        <div className="flex gap-1.5 mt-2 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => sound.tap()}
              className="shrink-0 h-[27px] px-3 rounded-full bg-[#1c1c1e]/88 backdrop-blur-md border border-white/12 text-[11px] text-white/80"
            >
              {category}
            </button>
          ))}
        </div>
        {query.trim().length > 0 && (
          <div className="mt-2 rounded-[12px] bg-[#1c1c1e]/95 backdrop-blur-xl border border-white/10 overflow-hidden">
            {matches.length === 0 ? (
              <p className="px-3 py-2.5 text-[12px] text-white/45">No places found</p>
            ) : (
              matches.map((place) => (
                <button
                  key={place.id}
                  type="button"
                  onClick={() => {
                    sound.tap();
                    setSelected(place);
                    setRoute(false);
                    setQuery('');
                  }}
                  className="w-full text-left px-3 py-2.5 border-b border-white/8 last:border-0 flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full" style={{ background: place.color }} />
                  <span className="flex-1 min-w-0">
                    <span className="block text-[13px] font-medium truncate">{place.name}</span>
                    <span className="block text-[10px] text-white/40 truncate">{place.address}</span>
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>

      {PLACES.map((place) => (
        <button
          key={place.id}
          type="button"
          onClick={() => {
            sound.tap();
            setSelected(place);
            setRoute(false);
          }}
          aria-label={place.name}
          data-testid={`maps-pin-${place.id}`}
          className="absolute -translate-x-1/2 -translate-y-full flex flex-col items-center"
          style={{
            left: `${(place.x / 393) * 100}%`,
            top: `${(place.y / 620) * 100}%`,
            filter: selected?.id === place.id ? 'drop-shadow(0 6px 10px rgba(0,0,0,0.5))' : undefined
          }}
        >
          <span
            className="w-[26px] h-[26px] rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white"
            style={{ background: place.color }}
          >
            {place.name.slice(0, 1)}
          </span>
          <span className="w-[2px] h-[8px]" style={{ background: place.color }} />
        </button>
      ))}

      <div className="absolute right-3 bottom-[150px] flex flex-col gap-2">
        <button
          type="button"
          onClick={() => sound.tap()}
          className="w-10 h-10 rounded-full bg-[#1c1c1e]/92 backdrop-blur-xl border border-white/12 flex items-center justify-center shadow-lg"
          aria-label="Centre on my location"
        >
          <Navigation className="w-[18px] h-[18px] text-[#0a84ff]" />
        </button>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            key={selected.id}
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={IOS_SPRING}
            className="absolute inset-x-2.5 bottom-2.5 rounded-[22px] overflow-hidden bg-[#1c1c1e]/96 backdrop-blur-2xl border border-white/12 shadow-[0_-10px_40px_rgba(0,0,0,0.45)]"
          >
            <div className="p-3.5">
              <div className="flex items-start gap-2">
                <div className="flex-1 min-w-0">
                  <h2 className="text-[17px] font-semibold truncate">{selected.name}</h2>
                  <p className="text-[11px] text-white/45 truncate mt-0.5">{selected.address}</p>
                  <p className="text-[10px] text-[#30d158] mt-1">Open · Closes 11 PM</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Dismiss place"
                  className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {route ? (
                <div className="mt-3 rounded-xl bg-white/8 border border-white/10 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-medium">Fastest route</span>
                    <span className="text-[11px] text-white/45">via Outer Ring Rd</span>
                  </div>
                  <div className="text-[22px] font-light mt-1 tabular-nums">
                    12 min <span className="text-[13px] text-white/50">5.4 km</span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <button type="button" onClick={() => sound.tap()} className="flex-1 h-8 rounded-lg bg-white/10 flex items-center justify-center gap-1.5 text-[11px]">
                      <Car className="w-3.5 h-3.5" /> Drive
                    </button>
                    <button type="button" onClick={() => sound.tap()} className="flex-1 h-8 rounded-lg bg-white/10 flex items-center justify-center gap-1.5 text-[11px] text-white/60">
                      <Bike className="w-3.5 h-3.5" /> Ride
                    </button>
                    <button type="button" onClick={() => sound.tap()} className="flex-1 h-8 rounded-lg bg-white/10 flex items-center justify-center gap-1.5 text-[11px] text-white/60">
                      <Footprints className="w-3.5 h-3.5" /> Walk
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      sound.tap();
                      setRoute(true);
                    }}
                    data-testid="maps-directions"
                    className="flex-1 h-9 rounded-[10px] bg-[#0a84ff] text-white text-[13px] font-medium flex items-center justify-center gap-1.5 active:scale-[0.98]"
                  >
                    <Navigation className="w-3.5 h-3.5" /> Directions
                  </button>
                  <button
                    type="button"
                    onClick={() => sound.tap()}
                    className="w-9 h-9 rounded-[10px] bg-white/10 flex items-center justify-center"
                    aria-label="Share place"
                  >
                    <span className="text-[13px] text-[#0a84ff]">↗</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => sound.tap()}
                    className="w-9 h-9 rounded-[10px] bg-white/10 flex items-center justify-center text-[13px] text-[#0a84ff]"
                    aria-label="Call place"
                  >
                    ☎
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
