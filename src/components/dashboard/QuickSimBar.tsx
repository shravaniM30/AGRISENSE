import React from 'react';
import {
  RefreshCw,
  Download,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
} from 'lucide-react';
import { usePlant } from '../../context/PlantContext';
import { downloadHealthReport } from '../../services/exportService';

export const QuickSimBar: React.FC = () => {
  const {
    readings,
    assessment,
    settings,
    isRefreshing,
    refreshData,
    setSimulationPreset,
  } = usePlant();

  const handleDownloadReport = () => {
    downloadHealthReport(readings, assessment, settings);
  };

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-4 shadow-soft">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left Action Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Refresh Sensor Data Button */}
          <button
            onClick={refreshData}
            disabled={isRefreshing || !settings.esp32Connected}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm ${
              !settings.esp32Connected
                ? 'bg-slate-200 text-slate-400 dark:bg-slate-800 dark:text-slate-600 cursor-not-allowed'
                : 'bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-emerald-500/20'
            }`}
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
            <span>{isRefreshing ? 'Polling Sensors...' : 'Refresh Sensor Data'}</span>
          </button>

          {/* Download Report Button */}
          <button
            onClick={handleDownloadReport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 active:scale-95 transition-all shadow-sm"
          >
            <Download size={16} />
            <span>Download Report</span>
          </button>
        </div>

        {/* Right Simulation Preset Switcher */}
        <div className="flex flex-wrap items-center gap-2 pt-3 lg:pt-0 border-t lg:border-t-0 border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mr-1 font-medium">
            <Sliders size={13} className="text-emerald-500" />
            <span className="hidden sm:inline">Simulation Presets:</span>
          </div>

          <button
            onClick={() => setSimulationPreset('healthy')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              settings.simulationPreset === 'healthy'
                ? 'bg-emerald-500 text-white border-emerald-600 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/40'
            }`}
          >
            <CheckCircle2 size={13} />
            Healthy
          </button>

          <button
            onClick={() => setSimulationPreset('stress')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              settings.simulationPreset === 'stress'
                ? 'bg-amber-500 text-white border-amber-600 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-amber-50 dark:hover:bg-amber-950/40'
            }`}
          >
            <AlertTriangle size={13} />
            Possible Stress
          </button>

          <button
            onClick={() => setSimulationPreset('critical')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              settings.simulationPreset === 'critical'
                ? 'bg-rose-500 text-white border-rose-600 shadow-sm'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-950/40'
            }`}
          >
            <AlertOctagon size={13} />
            Critical
          </button>
        </div>
      </div>
    </div>
  );
};
