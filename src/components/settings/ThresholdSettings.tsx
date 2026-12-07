import React, { useState } from 'react';
import { usePlant } from '../../context/PlantContext';
import { Sliders, Bell, Mail, Check, Save, RotateCcw } from 'lucide-react';
import { SensorThresholds } from '../../types/sensor';
import { DEFAULT_THRESHOLDS } from '../../services/sensorService';

export const ThresholdSettings: React.FC = () => {
  const { settings, updateSettings } = usePlant();
  const [thresholds, setThresholds] = useState<SensorThresholds>(settings.thresholds);
  const [dashboardAlerts, setDashboardAlerts] = useState(settings.dashboardAlerts);
  const [emailAlerts, setEmailAlerts] = useState(settings.emailAlerts);
  const [emailRecipient, setEmailRecipient] = useState(settings.emailRecipient || '');
  const [savedAlert, setSavedAlert] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      thresholds,
      dashboardAlerts,
      emailAlerts,
      emailRecipient,
    });
    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 2500);
  };

  const handleReset = () => {
    setThresholds(DEFAULT_THRESHOLDS);
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Sliders size={20} className="text-emerald-500" />
            Alert Thresholds & Notifications
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Customize physiological boundary limits for stress pattern detection
          </p>
        </div>

        <div className="flex items-center gap-2">
          {savedAlert && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 animate-fadeIn">
              <Check size={14} /> Saved
            </span>
          )}
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-200 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
          >
            <RotateCcw size={12} />
            <span>Reset Thresholds</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Sensor Thresholds Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* MQ-135 Max */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              MQ-135 Gas Limit (ppm)
            </label>
            <span className="text-[11px] text-slate-400 block mb-2">Triggers stress above</span>
            <input
              type="number"
              value={thresholds.mq135Max}
              onChange={(e) =>
                setThresholds({ ...thresholds, mq135Max: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* MQ-3 Max */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              MQ-3 Ethanol Limit (ppm)
            </label>
            <span className="text-[11px] text-slate-400 block mb-2">Triggers stress above</span>
            <input
              type="number"
              value={thresholds.mq3Max}
              onChange={(e) =>
                setThresholds({ ...thresholds, mq3Max: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* BME680 VOC Max */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              BME680 TVOC Limit (ppb)
            </label>
            <span className="text-[11px] text-slate-400 block mb-2">Triggers stress above</span>
            <input
              type="number"
              value={thresholds.bme680Max}
              onChange={(e) =>
                setThresholds({ ...thresholds, bme680Max: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* Soil Moisture Min */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              Soil Moisture Minimum (%)
            </label>
            <span className="text-[11px] text-slate-400 block mb-2">Drought warning below</span>
            <input
              type="number"
              value={thresholds.soilMoistureMin}
              onChange={(e) =>
                setThresholds({ ...thresholds, soilMoistureMin: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* Canopy Temp Max */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              Temperature Maximum (°C)
            </label>
            <span className="text-[11px] text-slate-400 block mb-2">Heat stress limit</span>
            <input
              type="number"
              value={thresholds.tempMax}
              onChange={(e) =>
                setThresholds({ ...thresholds, tempMax: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {/* Humidity Min */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/70">
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">
              Humidity Minimum (%)
            </label>
            <span className="text-[11px] text-slate-400 block mb-2">Dry air boundary</span>
            <input
              type="number"
              value={thresholds.humidityMin}
              onChange={(e) =>
                setThresholds({ ...thresholds, humidityMin: Number(e.target.value) })
              }
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono text-sm focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>
        </div>

        {/* Notification Channel Toggles */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Alert Channels
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Dashboard Alerts Toggle */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                  <Bell size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    Dashboard Banners
                  </div>
                  <div className="text-xs text-slate-400">
                    Show high-visibility alerts on dashboard
                  </div>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={dashboardAlerts}
                  onChange={(e) => setDashboardAlerts(e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-emerald-600"></div>
              </label>
            </div>

            {/* Email Alerts Toggle */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                      Email Alert Dispatch
                    </div>
                    <div className="text-xs text-slate-400">
                      Simulate automated email digest upon stress
                    </div>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={emailAlerts}
                    onChange={(e) => setEmailAlerts(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-slate-600 peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              {emailAlerts && (
                <div>
                  <input
                    type="email"
                    value={emailRecipient}
                    onChange={(e) => setEmailRecipient(e.target.value)}
                    placeholder="student-researcher@iot-lab.edu"
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-sm shadow-emerald-500/20 transition-all"
          >
            <Save size={16} />
            <span>Save Thresholds & Alerts</span>
          </button>
        </div>
      </form>
    </div>
  );
};
