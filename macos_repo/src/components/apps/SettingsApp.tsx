import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useDevice } from '../../context/DeviceContext';
import { 
  Settings, 
  Moon, 
  Sun, 
  Volume2, 
  VolumeX, 
  Vibrate, 
  Wifi, 
  Bluetooth, 
  ShieldCheck, 
  Camera, 
  Cloud, 
  Smartphone, 
  Laptop, 
  Sliders, 
  Move,
  Info 
} from 'lucide-react';
import { sound } from '../../utils/audioHaptics';

export const SettingsApp: React.FC = () => {
  const { settings, updateSettings, deviceMode, toggleDeviceMode } = useDevice();
  const [previewPhase, setPreviewPhase] = useState<'idle' | 'fly'>('idle');
  const [tileBounce, setTileBounce] = useState(false);
  const previewWinRef = useRef<HTMLDivElement>(null);
  const previewTileRef = useRef<HTMLDivElement>(null);
  const [previewVector, setPreviewVector] = useState({ dx: 120, dy: 30 });

  const runPreview = () => {
    sound.tap();
    const win = previewWinRef.current;
    const tile = previewTileRef.current;
    if (win && tile) {
      const g = win.getBoundingClientRect();
      const t = tile.getBoundingClientRect();
      setPreviewVector({
        dx: t.left + t.width / 2 - (g.left + g.width / 2),
        dy: t.top + t.height / 2 - (g.top + g.height / 2)
      });
    }
    setPreviewPhase('fly');
    if (settings.dockBounce && !settings.reduceMotion) setTileBounce(true);
  };

  const WALLPAPERS = [
    { name: 'Sequoia', preview: 'from-sky-700 via-indigo-900 to-slate-950' },
    { name: 'Sonoma', preview: 'from-emerald-700 via-teal-900 to-slate-950' },
    { name: 'Ventura', preview: 'from-orange-500 via-blue-800 to-indigo-950' },
    { name: 'Monterey', preview: 'from-cyan-500 via-blue-800 to-violet-950' },
    { name: 'Big Sur', preview: 'from-blue-500 via-indigo-800 to-slate-950' },
    { name: 'Catalina Island', preview: 'from-amber-500 via-sky-700 to-blue-950' },
    { name: 'Mojave', preview: 'from-amber-700 via-orange-900 to-slate-950' },
    { name: 'High Sierra', preview: 'from-cyan-400 via-blue-700 to-slate-950' },
    { name: 'Sierra', preview: 'from-slate-500 via-blue-900 to-slate-950' },
    { name: 'Yosemite', preview: 'from-sky-500 via-slate-700 to-slate-950' },
    { name: 'Dynamic Desktop', preview: 'from-indigo-500 via-fuchsia-700 to-orange-500' },
    { name: 'Stills / Landscape', preview: 'from-emerald-500 via-sky-700 to-slate-900' },
    { name: 'Solid Colors', preview: 'from-neutral-700 via-neutral-800 to-neutral-950' },
    { name: 'Color Gradients', preview: 'from-cyan-500 via-blue-600 to-violet-700' }
  ];

  return (
    <div className="h-full w-full overflow-y-auto bg-neutral-950/90 text-neutral-100 p-4 sm:p-6 select-text space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-neutral-800">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            Abinash Portfolio
          </h1>
          <p className="text-xs text-neutral-400 mt-0.5">
            Configure desktop and mobile simulator hardware controls.
          </p>
        </div>

      </div>

      {/* Grid Settings Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Appearance & Wallpaper */}
        <div className="p-4 rounded-2xl bg-neutral-900/50 dark:bg-neutral-900/50 light:bg-white border border-neutral-800 dark:border-neutral-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Sun className="w-4 h-4 text-amber-400" />
            Theme & Appearance
          </h3>

          {/* Theme Segmented Switcher */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-neutral-950/80 border border-neutral-800">
            {(['dark', 'light', 'system'] as const).map((t) => (
              <button
                key={t}
                onClick={() => {
                  sound.tap();
                  updateSettings({ theme: t });
                }}
                className={`py-1.5 px-2 rounded-lg text-xs font-medium capitalize transition-all cursor-pointer ${
                  settings.theme === t
                    ? 'bg-[#007AFF] text-white shadow-sm font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {t === 'system' ? 'Auto System' : `${t} Mode`}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {WALLPAPERS.map((wp, idx) => (
              <button
                key={wp.name}
                onClick={() => updateSettings({ wallpaperIndex: idx })}
                className={`p-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                  settings.wallpaperIndex === idx
                    ? 'border-cyan-500 bg-neutral-800/80 text-white shadow-xs'
                    : 'border-neutral-800 bg-neutral-900 text-neutral-400 hover:text-white'
                }`}
              >
                <div className={`w-full h-8 rounded-lg bg-gradient-to-r ${wp.preview} mb-1.5 border border-neutral-800`} />
                <div className="text-[11px] font-medium truncate">{wp.name}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Camera Control Configuration */}
        <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Camera className="w-4 h-4 text-cyan-400" />
            Camera Control Settings
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
              <div>
                <div className="font-semibold text-white">Camera Control Launch Action</div>
                <div className="text-[10px] text-neutral-500">How pressing the side Camera Control button responds</div>
              </div>
              <select
                value={settings.cameraControlClickCount}
                onChange={(e: any) => updateSettings({ cameraControlClickCount: e.target.value })}
                className="bg-neutral-800 border border-neutral-700 text-xs text-cyan-300 rounded-lg p-1.5"
              >
                <option value="single">Single Press</option>
                <option value="double">Double Press</option>
              </select>
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
              <div>
                <div className="font-semibold text-white">Lock Focus & Exposure (AE/AF)</div>
                <div className="text-[10px] text-neutral-500">Hold lightly on Camera Control to lock exposure</div>
              </div>
              <input
                type="checkbox"
                checked={settings.lockFocusExposureSetting}
                onChange={(e) => updateSettings({ lockFocusExposureSetting: e.target.checked })}
                className="accent-cyan-400 cursor-pointer w-4 h-4"
              />
            </div>
          </div>
        </div>

        {/* Audio & Haptic Feedback */}
        <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Volume2 className="w-4 h-4 text-emerald-400" />
            Tactile Audio & Haptics
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
              <div className="font-semibold text-white">Web Audio Synthesizer Effects</div>
              <input
                type="checkbox"
                checked={settings.soundEnabled}
                onChange={(e) => updateSettings({ soundEnabled: e.target.checked })}
                className="accent-cyan-400 cursor-pointer w-4 h-4"
              />
            </div>

            <div className="flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
              <div className="font-semibold text-white">Capacitive Haptic Simulation</div>
              <input
                type="checkbox"
                checked={settings.hapticEnabled}
                onChange={(e) => updateSettings({ hapticEnabled: e.target.checked })}
                className="accent-cyan-400 cursor-pointer w-4 h-4"
              />
            </div>
          </div>
        </div>

        {/* Motion & Animation */}
        <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <Move className="w-4 h-4 text-violet-400" />
            Motion &amp; Animation
          </h3>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-neutral-900 border border-neutral-800">
              <div>
                <div className="font-semibold text-white">Reduce Motion</div>
                <div className="text-[10px] text-neutral-500">
                  Turns Dock magnification, the launch bounce and the minimise flight into fades.
                </div>
              </div>
              <input
                data-motion-control="reduce-motion"
                type="checkbox"
                checked={settings.reduceMotion}
                onChange={(e) => updateSettings({ reduceMotion: e.target.checked })}
                className="accent-cyan-400 cursor-pointer w-4 h-4 shrink-0"
              />
            </div>

            <div
              data-motion-group="effects"
              className={`p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 space-y-2 ${
                settings.reduceMotion ? 'opacity-40' : ''
              }`}
            >
              <div className="font-semibold text-white">Minimise windows</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(['genie', 'scale'] as const).map(mode => (
                  <button
                    key={mode}
                    data-motion-effect={mode}
                    disabled={settings.reduceMotion}
                    onClick={() => {
                      sound.tap();
                      updateSettings({ minimizeEffect: mode });
                    }}
                    className={`py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                      settings.minimizeEffect === mode
                        ? 'bg-[#007AFF] text-white font-semibold'
                        : 'bg-neutral-800 text-neutral-400 hover:text-white'
                    }`}
                  >
                    {mode === 'genie' ? 'Genie' : 'Scale'}
                  </button>
                ))}
              </div>
              <div className="text-[10px] leading-snug text-neutral-500">
                Genie accelerates into the Dock. Scale shrinks on the same path with an even ease.
              </div>
            </div>

            <div className={`flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 ${
              settings.reduceMotion ? 'opacity-40' : ''
            }`}>
              <div>
                <div className="font-semibold text-white">Dock magnification</div>
                <div className="text-[10px] text-neutral-500">Icons swell under the pointer</div>
              </div>
              <input
                data-motion-control="dock-magnification"
                type="checkbox"
                disabled={settings.reduceMotion}
                checked={settings.dockMagnification}
                onChange={(e) => updateSettings({ dockMagnification: e.target.checked })}
                className="accent-cyan-400 cursor-pointer w-4 h-4 shrink-0"
              />
            </div>

            <div className={`flex items-center justify-between p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 ${
              settings.reduceMotion ? 'opacity-40' : ''
            }`}>
              <div>
                <div className="font-semibold text-white">Launch bounce</div>
                <div className="text-[10px] text-neutral-500">Icon hops when its window opens</div>
              </div>
              <input
                data-motion-control="dock-bounce"
                type="checkbox"
                disabled={settings.reduceMotion}
                checked={settings.dockBounce}
                onChange={(e) => updateSettings({ dockBounce: e.target.checked })}
                className="accent-cyan-400 cursor-pointer w-4 h-4 shrink-0"
              />
            </div>

            {/* Preview: runs the real curves and the real Dock vector on a mini window. */}
            <div data-motion-preview className="p-2.5 rounded-xl bg-neutral-950/70 border border-neutral-800">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-wider text-neutral-500">Preview</span>
                <button
                  data-motion-preview-run
                  onClick={runPreview}
                  className="px-2.5 py-1 rounded-lg bg-neutral-800 border border-neutral-700 text-[11px] font-semibold text-neutral-200 hover:text-white hover:bg-neutral-700 transition-colors cursor-pointer"
                >
                  Minimise
                </button>
              </div>

              <div className="relative h-20 overflow-hidden rounded-lg border border-neutral-800/80 bg-neutral-900/40">
                <motion.div
                  ref={previewWinRef}
                  data-motion-preview-win
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={
                    previewPhase === 'idle'
                      ? { x: 0, y: 0, scale: 1, opacity: 1, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
                      : settings.reduceMotion
                        ? { opacity: 0, transition: { duration: 0.25 } }
                        : settings.minimizeEffect === 'scale'
                          ? {
                              x: previewVector.dx,
                              y: previewVector.dy,
                              scale: 0.08,
                              opacity: 0.1,
                              transition: { duration: 0.5, ease: [0.42, 0, 0.58, 1] }
                            }
                          : {
                              x: previewVector.dx,
                              y: previewVector.dy,
                              scale: 0.08,
                              opacity: 0.12,
                              transition: { duration: 0.45, ease: [0.45, 0.05, 0.85, 0.6] }
                            }
                  }
                  onAnimationComplete={() => {
                    if (previewPhase === 'fly') setPreviewPhase('idle');
                  }}
                  className="absolute left-2.5 top-2.5 w-24 h-11 rounded-md bg-neutral-100 dark:bg-neutral-700 border border-neutral-400/60 shadow-lg"
                >
                  <div className="h-3 rounded-t-[5px] bg-neutral-300/80 dark:bg-neutral-600/80 flex items-center gap-1 px-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                </motion.div>

                <div
                  ref={previewTileRef}
                  data-motion-preview-tile
                  onAnimationEnd={() => setTileBounce(false)}
                  className={`absolute right-3 bottom-2.5 w-8 h-8 rounded-[9px] bg-gradient-to-b from-violet-400 to-violet-700 border border-white/25 shadow-md ${
                    tileBounce ? 'dock-bounce' : ''
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Security & iCloud */}
        <div className="p-4 rounded-2xl bg-neutral-900/50 border border-neutral-800 space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-400" />
            Security & iCloud Sync
          </h3>

          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
              <div>
                <div className="font-semibold text-white">Development Passcode</div>
                <div className="text-[10px] text-neutral-400 font-mono">Default passcode is <strong>0000</strong></div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                Active
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-between">
              <div>
                <div className="font-semibold text-white">iCloud Cross-Device Sync</div>
                <div className="text-[10px] text-neutral-400">4.8 GB of 5.0 GB used</div>
              </div>
              <span className="text-xs px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-mono">
                Synced
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
