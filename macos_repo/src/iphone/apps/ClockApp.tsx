import React from 'react';
import { Globe2, AlarmClock, Timer, Hourglass, Plus, Minus } from 'lucide-react';
import { useOSStore } from '../store/useOSStore';
import { sound } from '../utils/audioHaptics';

type Tab = 'world' | 'alarms' | 'stopwatch' | 'timers';

const CITIES = [
  { name: 'Bengaluru', zone: 'Asia/Kolkata', label: 'Home' },
  { name: 'Cupertino', zone: 'America/Los_Angeles', label: 'Today' },
  { name: 'London', zone: 'Europe/London', label: 'Today' },
  { name: 'Tokyo', zone: 'Asia/Tokyo', label: 'Tomorrow' },
  { name: 'New York', zone: 'America/New_York', label: 'Today' }
];

const timeParts = (zone: string) => {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: zone,
    hour: 'numeric',
    minute: 'numeric',
    hour12: true
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === 'hour')?.value || 12);
  const minute = Number(parts.find((part) => part.type === 'minute')?.value || 0);
  const period = parts.find((part) => part.type === 'dayPeriod')?.value || '';
  const isPM = period.toUpperCase() === 'PM';
  return {
    hour,
    minute,
    display: `${hour}:${String(minute).padStart(2, '0')} ${period}`,
    angleHour: ((hour % 12) + minute / 60) * 30,
    angleMinute: minute * 6
  };
};

const AnalogClock: React.FC<{ hour: number; minute: number }> = ({ hour, minute }) => (
  <svg viewBox="0 0 48 48" className="w-[42px] h-[42px]" aria-hidden>
    <circle cx="24" cy="24" r="23" fill="#1c1c1e" stroke="#3a3a3c" strokeWidth="1.5" />
    {Array.from({ length: 12 }).map((_, index) => {
      const angle = (index * 30 * Math.PI) / 180;
      const inner = index % 3 === 0 ? 18.4 : 19.6;
      return (
        <line
          key={index}
          x1={24 + Math.sin(angle) * inner}
          y1={24 - Math.cos(angle) * inner}
          x2={24 + Math.sin(angle) * 21}
          y2={24 - Math.cos(angle) * 21}
          stroke="white"
          strokeOpacity={index % 3 === 0 ? 0.85 : 0.4}
          strokeWidth={index % 3 === 0 ? 1.6 : 0.9}
          strokeLinecap="round"
        />
      );
    })}
    <line
      x1="24"
      y1="24"
      x2={24 + Math.sin((((hour % 12) + minute / 60) * 30 * Math.PI) / 180) * 11}
      y2={24 - Math.cos((((hour % 12) + minute / 60) * 30 * Math.PI) / 180) * 11}
      stroke="white"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <line
      x1="24"
      y1="24"
      x2={24 + Math.sin((minute * 6 * Math.PI) / 180) * 16}
      y2={24 - Math.cos((minute * 6 * Math.PI) / 180) * 16}
      stroke="#ff9f0a"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <circle cx="24" cy="24" r="1.8" fill="#ff9f0a" />
  </svg>
);

const formatStopwatch = (ms: number) => {
  const minutes = Math.floor(ms / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const centis = Math.floor((ms % 1000) / 10);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centis).padStart(2, '0')}`;
};

const formatTimer = (ms: number) => {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    : `${minutes}:${String(seconds).padStart(2, '0')}`;
};

export const ClockApp: React.FC = () => {
  const { islandTimerEndsAt, startIslandTimer, clearIslandTimer } = useOSStore();
  const [tab, setTab] = React.useState<Tab>('world');
  const [now, setNow] = React.useState(() => Date.now());
  const [alarms, setAlarms] = React.useState([
    { id: 'a1', time: '6:30 AM', label: 'Deep work', enabled: true },
    { id: 'a2', time: '8:00 AM', label: 'Standup', enabled: true },
    { id: 'a3', time: '10:30 PM', label: 'Wind down', enabled: false }
  ]);
  const [newAlarmCount, setNewAlarmCount] = React.useState(0);
  const [stopwatchRunning, setStopwatchRunning] = React.useState(false);
  const [stopwatchElapsed, setStopwatchElapsed] = React.useState(0);
  const [stopwatchBase, setStopwatchBase] = React.useState(0);
  const [laps, setLaps] = React.useState<number[]>([]);

  React.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  React.useEffect(() => {
    if (!stopwatchRunning) return;
    const started = Date.now();
    const id = window.setInterval(() => {
      setStopwatchElapsed(stopwatchBase + (Date.now() - started));
    }, 31);
    return () => window.clearInterval(id);
  }, [stopwatchRunning, stopwatchBase]);

  const toggleStopwatch = () => {
    sound.tap();
    if (stopwatchRunning) {
      setStopwatchBase(stopwatchElapsed);
      setStopwatchRunning(false);
    } else {
      setStopwatchRunning(true);
    }
  };

  const resetStopwatch = () => {
    sound.tap();
    setStopwatchRunning(false);
    setStopwatchElapsed(0);
    setStopwatchBase(0);
    setLaps([]);
  };

  const addAlarm = () => {
    sound.tap();
    setNewAlarmCount((count) => count + 1);
    setAlarms((prev) => [
      ...prev,
      { id: `a-new-${Date.now()}`, time: '7:00 AM', label: `Alarm ${prev.length + 1}`, enabled: true }
    ]);
  };

  const startTimer = (minutes: number) => {
    sound.tap();
    startIslandTimer(Date.now() + minutes * 60000);
  };

  const timerRemaining = islandTimerEndsAt ? islandTimerEndsAt - now : 0;

  const tabs: { id: Tab; label: string; Icon: React.FC<{ className?: string }> }[] = [
    { id: 'world', label: 'World Clock', Icon: Globe2 },
    { id: 'alarms', label: 'Alarms', Icon: AlarmClock },
    { id: 'stopwatch', label: 'Stopwatch', Icon: Hourglass },
    { id: 'timers', label: 'Timers', Icon: Timer }
  ];

  return (
    <div className="flex-1 min-h-0 w-full flex flex-col bg-black text-white overflow-hidden" data-testid="clock-app">
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-1 pb-3">
        <h1 className="text-[34px] leading-none font-bold tracking-tight mb-4">Clock</h1>

        {tab === 'world' && (
          <div className="space-y-0.5">
            {CITIES.map((city) => {
              const time = timeParts(city.zone);
              return (
                <div key={city.name} className="flex items-center gap-3 py-2.5 border-b border-white/8" data-testid={`world-${city.name.toLowerCase()}`}>
                  <AnalogClock hour={time.hour} minute={time.minute} />
                  <div className="flex-1 min-w-0">
                    <div className="text-[15px] font-medium truncate">{city.name}</div>
                    <div className="text-[11px] text-white/45">{city.label}</div>
                  </div>
                  <div className="text-[30px] font-light tabular-nums tracking-tight">{time.display}</div>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'alarms' && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[12px] uppercase tracking-wider text-white/40">Alarms</span>
              <button
                type="button"
                onClick={addAlarm}
                data-testid="clock-add-alarm"
                className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center active:scale-95"
                aria-label="Add alarm"
              >
                <Plus className="w-4 h-4 text-[#0a84ff]" />
              </button>
            </div>
            {alarms.map((alarm) => (
              <div key={alarm.id} className="flex items-center gap-3 py-3 border-b border-white/8">
                <div className="flex-1 min-w-0">
                  <div className={`text-[28px] font-light tabular-nums ${alarm.enabled ? 'text-white' : 'text-white/35'}`}>
                    {alarm.time}
                  </div>
                  <div className="text-[11px] text-white/45 truncate">{alarm.label}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={alarm.enabled}
                  aria-label={`Toggle ${alarm.label}`}
                  onClick={() => {
                    sound.tap();
                    setAlarms((prev) =>
                      prev.map((item) => (item.id === alarm.id ? { ...item, enabled: !item.enabled } : item))
                    );
                  }}
                  className={`w-[46px] h-[27px] rounded-full transition-colors relative ${alarm.enabled ? 'bg-[#30d158]' : 'bg-white/20'}`}
                >
                  <span
                    className={`absolute top-[2px] w-[23px] h-[23px] rounded-full bg-white shadow transition-transform ${
                      alarm.enabled ? 'translate-x-[21px]' : 'translate-x-[2px]'
                    }`}
                  />
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${alarm.label}`}
                  onClick={() => {
                    sound.tap();
                    setAlarms((prev) => prev.filter((item) => item.id !== alarm.id));
                  }}
                  className="w-6 h-6 flex items-center justify-center text-white/30 active:text-white/70"
                >
                  <Minus className="w-4 h-4" />
                </button>
              </div>
            ))}
            {alarms.length === 0 && <p className="text-white/40 text-[13px] py-8 text-center">No alarms</p>}
            {newAlarmCount > 0 && (
              <p className="text-[10px] text-white/35 mt-3">New alarms are on by default.</p>
            )}
          </div>
        )}

        {tab === 'stopwatch' && (
          <div className="flex flex-col items-center">
            <div className="text-[64px] leading-none font-extralight tabular-nums tracking-tighter mt-6" data-testid="stopwatch-display">
              {formatStopwatch(stopwatchElapsed)}
            </div>
            <div className="flex items-center gap-8 mt-8">
              <button
                type="button"
                onClick={() => {
                  sound.tap();
                  if (stopwatchRunning) setLaps((prev) => [stopwatchElapsed, ...prev]);
                  else resetStopwatch();
                }}
                data-testid="stopwatch-reset"
                className="w-[74px] h-[74px] rounded-full bg-[#333336] text-white text-[15px] active:scale-95"
              >
                {stopwatchRunning ? 'Lap' : 'Reset'}
              </button>
              <button
                type="button"
                onClick={toggleStopwatch}
                data-testid="stopwatch-toggle"
                className={`w-[74px] h-[74px] rounded-full text-[15px] font-medium active:scale-95 ${
                  stopwatchRunning ? 'bg-[#3d1f1f] text-[#ff453a]' : 'bg-[#0f2b18] text-[#30d158]'
                }`}
              >
                {stopwatchRunning ? 'Stop' : 'Start'}
              </button>
            </div>
            <div className="w-full mt-8">
              {laps.map((lap, index) => (
                <div key={`${lap}-${index}`} className="flex justify-between text-[13px] py-2 border-b border-white/8 tabular-nums">
                  <span className="text-white/60">Lap {laps.length - index}</span>
                  <span>{formatStopwatch(lap)}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'timers' && (
          <div>
            {timerRemaining > 0 ? (
              <div className="flex flex-col items-center pt-8">
                <div className="relative w-[188px] h-[188px] rounded-full border-[5px] border-white/10 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-[5px] border-[#ff9f0a] border-r-transparent border-b-transparent rotate-45" />
                  <span className="text-[38px] font-light tabular-nums" data-testid="timer-remaining">
                    {formatTimer(timerRemaining)}
                  </span>
                </div>
                <p className="text-[12px] text-white/45 mt-4">Timer running in the Dynamic Island</p>
                <button
                  type="button"
                  onClick={() => {
                    sound.tap();
                    clearIslandTimer();
                  }}
                  data-testid="timer-cancel"
                  className="mt-5 px-6 h-[42px] rounded-full bg-[#3d1f1f] text-[#ff453a] text-[14px] font-medium active:scale-95"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <>
                <p className="text-[12px] uppercase tracking-wider text-white/40 mb-3">Quick timers</p>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 3, 5, 10, 15, 30].map((minutes) => (
                    <button
                      key={minutes}
                      type="button"
                      data-testid={`timer-preset-${minutes}`}
                      onClick={() => startTimer(minutes)}
                      className="h-[74px] rounded-2xl bg-[#1c1c1e] border border-white/10 flex flex-col items-center justify-center active:scale-95"
                    >
                      <span className="text-[24px] font-light tabular-nums">{minutes}</span>
                      <span className="text-[10px] text-white/45 uppercase tracking-wider">min</span>
                    </button>
                  ))}
                </div>
                <p className="text-[11px] leading-relaxed text-white/35 mt-5">
                  Starting a timer mirrors it in the Dynamic Island, exactly like iOS. Tap the island to open the full countdown.
                </p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="shrink-0 border-t border-white/10 bg-[#131315]/95 backdrop-blur-xl px-1 pt-1.5 pb-1 flex items-stretch justify-around">
        {tabs.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            data-testid={`clock-tab-${id}`}
            onClick={() => {
              sound.tap();
              setTab(id);
            }}
            className={`flex-1 flex flex-col items-center gap-1 py-1 rounded-lg ${
              tab === id ? 'text-[#ff9f0a]' : 'text-white/45'
            }`}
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
