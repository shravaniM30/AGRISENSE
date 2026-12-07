import React from 'react';
import { usePlant } from '../../context/PlantContext';
import { Cpu, Wifi, WifiOff, CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';

export const SimulationSettings: React.FC = () => {
  const {
    settings,
    updateSettings,
    setSimulationPreset,
    toggleEsp32Connection,
    resetSettings,
  } = usePlant();

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Cpu size={20} className="text-emerald-500" />
            Hardware & Simulation Engine
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Control telemetry generation mode and test student demonstration scenarios
          </p>
        </div>

        <button
          type="button"
          onClick={resetSettings}
          className="text-xs text-rose-600 dark:text-rose-400 hover:underline font-semibold"
        >
          Reset All Defaults
        </button>
      </div>

      <div className="space-y-6">
        {/* Simulation Mode Toggle Card */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/70 dark:border-emerald-800/60">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-emerald-950 dark:text-emerald-200">
                Simulation Engine Active
              </span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200">
                Demo Ready
              </span>
            </div>
            <p className="text-xs text-emerald-800/80 dark:text-emerald-300/80 mt-1">
              Generates realistic microclimate cycles and volatile emission fluctuations locally.
              When disabled, code defaults to external ESP32 endpoint.
            </p>
          </div>

          <label className="relative inline-flex items-center cursor-pointer ml-4">
            <input
              type="checkbox"
              checked={settings.simulationMode}
              onChange={(e) => updateSettings({ simulationMode: e.target.checked })}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-emerald-600"></div>
          </label>
        </div>

        {/* ESP32 Connection Simulator */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
          <div>
            <div className="flex items-center gap-2">
              <div
                className={`p-1.5 rounded-lg ${
                  settings.esp32Connected
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-600'
                    : 'bg-rose-100 dark:bg-rose-950 text-rose-600'
                }`}
              >
                {settings.esp32Connected ? <Wifi size={16} /> : <WifiOff size={16} />}
              </div>
              <span className="text-sm font-bold text-slate-800 dark:text-slate-200">
                ESP32 Hardware Node Connection
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Toggle offline state to simulate wireless packet drop, greenhouse power loss, or ESP32 disconnection.
            </p>
          </div>

          <button
            type="button"
            onClick={toggleEsp32Connection}
            className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all shrink-0 ${
              settings.esp32Connected
                ? 'bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-300 hover:bg-rose-100'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm'
            }`}
          >
            {settings.esp32Connected ? 'Simulate Disconnect' : 'Reconnect Hardware Node'}
          </button>
        </div>

        {/* Quick Simulation Presets */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Quick Plant Condition Presets (Instant Telemetry Injection)
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <button
              type="button"
              onClick={() => setSimulationPreset('healthy')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                settings.simulationPreset === 'healthy'
                  ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/50 shadow-sm ring-2 ring-emerald-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5">
                  <CheckCircle2 size={16} /> Healthy Baseline
                </span>
                <span className="text-[10px] uppercase font-bold text-emerald-600">Standard</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                MQ-135: 180 &bull; MQ-3: 90 &bull; BME680: 120 ppb &bull; Soil: 68% &bull; Temp: 27°C
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSimulationPreset('stress')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                settings.simulationPreset === 'stress'
                  ? 'border-amber-500 bg-amber-50/70 dark:bg-amber-950/50 shadow-sm ring-2 ring-amber-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle size={16} /> Possible Stress
                </span>
                <span className="text-[10px] uppercase font-bold text-amber-600">Warning</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                MQ-135: 360 &bull; MQ-3: 210 &bull; BME680: 290 ppb &bull; Soil: 28% &bull; Temp: 31°C
              </p>
            </button>

            <button
              type="button"
              onClick={() => setSimulationPreset('critical')}
              className={`p-4 rounded-2xl border text-left transition-all ${
                settings.simulationPreset === 'critical'
                  ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/50 shadow-sm ring-2 ring-rose-500/20'
                  : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                  <AlertOctagon size={16} /> Critical Pattern
                </span>
                <span className="text-[10px] uppercase font-bold text-rose-600">Urgent</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                MQ-135: 540 &bull; MQ-3: 385 &bull; BME680: 470 ppb &bull; Soil: 16% &bull; Temp: 35.5°C
              </p>
            </button>
          </div>
        </div>

        {/* Polling Rate Slider */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Live Simulation Refresh Interval: {settings.refreshInterval} seconds
            </label>
            <span className="text-xs text-slate-400">
              {settings.refreshInterval === 0 ? 'Manual refresh only' : 'Auto-ticker active'}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={30}
            step={5}
            value={settings.refreshInterval}
            onChange={(e) => updateSettings({ refreshInterval: Number(e.target.value) })}
            className="w-full accent-emerald-600 cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-mono">
            <span>0s (Paused)</span>
            <span>5s</span>
            <span>10s</span>
            <span>15s</span>
            <span>30s</span>
          </div>
        </div>
      </div>
    </div>
  );
};
