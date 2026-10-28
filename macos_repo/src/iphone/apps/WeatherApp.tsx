import React from 'react';
import { CloudSun, Cloud, CloudRain, Sun, Wind, Droplets, Eye, Gauge, Thermometer, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { IOS_SPRING } from '../utils/motion';

const HOURLY = [
  { time: 'Now', icon: CloudSun, temp: 28 },
  { time: '11AM', icon: CloudSun, temp: 29 },
  { time: '12PM', icon: Sun, temp: 31 },
  { time: '1PM', icon: Sun, temp: 32 },
  { time: '2PM', icon: CloudSun, temp: 31 },
  { time: '3PM', icon: Cloud, temp: 30 },
  { time: '4PM', icon: CloudRain, temp: 27 },
  { time: '5PM', icon: Cloud, temp: 26 }
];

const DAILY = [
  { day: 'Today', icon: CloudSun, low: 21, high: 32, rain: 10 },
  { day: 'Tue', icon: CloudRain, low: 20, high: 28, rain: 70 },
  { day: 'Wed', icon: Cloud, low: 20, high: 29, rain: 30 },
  { day: 'Thu', icon: Sun, low: 21, high: 32, rain: 0 },
  { day: 'Fri', icon: Sun, low: 22, high: 33, rain: 0 },
  { day: 'Sat', icon: CloudSun, low: 22, high: 31, rain: 10 },
  { day: 'Sun', icon: CloudRain, low: 21, high: 29, rain: 55 }
];

const Detail: React.FC<{
  Icon: React.FC<{ className?: string }>;
  label: string;
  value: string;
  hint: string;
}> = ({ Icon, label, value, hint }) => (
  <div className="rounded-2xl bg-white/12 border border-white/18 backdrop-blur-xl p-3 flex flex-col gap-1.5">
    <div className="flex items-center gap-1.5 text-white/65">
      <Icon className="w-3.5 h-3.5" />
      <span className="text-[10px] uppercase tracking-wider">{label}</span>
    </div>
    <span className="text-[22px] leading-none font-light tabular-nums">{value}</span>
    <span className="text-[10px] text-white/50">{hint}</span>
  </div>
);

export const WeatherApp: React.FC = () => {
  const globalMin = Math.min(...DAILY.map((day) => day.low));
  const globalMax = Math.max(...DAILY.map((day) => day.high));

  return (
    <div
      className="flex-1 min-h-0 w-full flex flex-col overflow-hidden text-white"
      data-testid="weather-app"
      style={{ background: 'linear-gradient(180deg, #1b3a63 0%, #2a5b8f 34%, #3f7fae 62%, #6aa3c9 100%)' }}
    >
      <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 pt-1.5 pb-4">
        <div className="flex items-center justify-center gap-1 text-[13px] font-medium text-white/90">
          <MapPin className="w-3.5 h-3.5" />
          Bengaluru
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={IOS_SPRING}
          className="flex flex-col items-center mt-1"
        >
          <div className="text-[88px] leading-none font-thin tracking-tighter">28°</div>
          <div className="text-[15px] text-white/80 -mt-1">Partly Cloudy</div>
          <div className="text-[13px] text-white/65 mt-0.5">H:32° L:21°</div>
          <CloudSun className="w-16 h-16 mt-1 text-white/90 drop-shadow-[0_8px_18px_rgba(0,0,0,0.35)]" strokeWidth={1.1} />
        </motion.div>

        <div className="mt-4 rounded-2xl bg-white/12 border border-white/18 backdrop-blur-xl px-2 py-3">
          <div className="px-2 pb-2 text-[10px] uppercase tracking-wider text-white/55 flex items-center gap-1">
            <Sun className="w-3 h-3" /> Hourly forecast
          </div>
          <div className="flex overflow-x-auto no-scrollbar">
            {HOURLY.map(({ time, icon: Icon, temp }) => (
              <div key={time} className="flex-1 min-w-[52px] flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-white/70">{time}</span>
                <Icon className="w-5 h-5 text-white/90" strokeWidth={1.6} />
                <span className="text-[15px] tabular-nums">{temp}°</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 rounded-2xl bg-white/12 border border-white/18 backdrop-blur-xl px-3 py-2">
          <div className="text-[10px] uppercase tracking-wider text-white/55 py-1.5">7-day forecast</div>
          {DAILY.map(({ day, icon: Icon, low, high, rain }) => {
            const left = ((low - globalMin) / (globalMax - globalMin)) * 100;
            const width = ((high - low) / (globalMax - globalMin)) * 100;
            return (
              <div key={day} className="flex items-center gap-2 py-[7px] border-t border-white/10 first:border-0">
                <span className="w-[42px] text-[12px] text-white/85">{day}</span>
                <Icon className="w-4 h-4 text-white/85 shrink-0" strokeWidth={1.6} />
                <span className="w-[30px] text-[10px] text-sky-200/80 tabular-nums">{rain}%</span>
                <span className="w-[26px] text-right text-[12px] text-white/55 tabular-nums">{low}°</span>
                <div className="flex-1 h-[4px] rounded-full bg-white/15 relative overflow-hidden">
                  <span
                    className="absolute inset-y-0 rounded-full"
                    style={{
                      left: `${left}%`,
                      width: `${Math.max(8, width)}%`,
                      background: 'linear-gradient(90deg, #8fd3ff, #ffd166)'
                    }}
                  />
                </div>
                <span className="w-[26px] text-right text-[12px] tabular-nums">{high}°</span>
              </div>
            );
          })}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <Detail Icon={Thermometer} label="Feels like" value="31°" hint="Humidity makes it warmer" />
          <Detail Icon={Wind} label="Wind" value="12 km/h" hint="From the south-west" />
          <Detail Icon={Droplets} label="Humidity" value="64%" hint="Dew point 20°" />
          <Detail Icon={Eye} label="Visibility" value="9 km" hint="Hazy afternoon" />
          <Detail Icon={Sun} label="UV index" value="7" hint="High · use sunscreen" />
          <Detail Icon={Gauge} label="Pressure" value="1012" hint="Steady" />
        </div>

        <p className="text-center text-[9px] text-white/40 mt-3">Illustrative forecast for the portfolio demo</p>
      </div>
    </div>
  );
};
