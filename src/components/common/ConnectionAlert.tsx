import React from 'react';
import { WifiOff, RefreshCw } from 'lucide-react';
import { usePlant } from '../../context/PlantContext';

export const ConnectionAlert: React.FC = () => {
  const { settings, toggleEsp32Connection, refreshData, isRefreshing } = usePlant();

  if (settings.esp32Connected) {
    return null;
  }

  return (
    <div className="mb-6 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800/80 p-4 md:p-5 shadow-soft transition-all">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 shrink-0">
            <WifiOff size={22} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-base font-semibold text-amber-900 dark:text-amber-200">
                ESP32 Disconnected
              </h4>
              <span className="px-2 py-0.5 text-xs font-semibold uppercase tracking-wider bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 rounded-md">
                Telemetry Halted
              </span>
            </div>
            <p className="text-sm text-amber-800/90 dark:text-amber-300/80 mt-1">
              No recent sensor packet received from the greenhouse node. Live telemetry updates are paused, displaying cached values.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 self-end md:self-center">
          <button
            onClick={toggleEsp32Connection}
            className="px-3.5 py-2 text-xs md:text-sm font-medium rounded-xl bg-amber-600 hover:bg-amber-700 text-white shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-amber-500/40 active:scale-95"
          >
            Reconnect ESP32
          </button>
          <button
            onClick={refreshData}
            disabled={isRefreshing}
            className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-amber-200 dark:border-amber-800/60 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-slate-700 transition-colors"
            title="Attempt Handshake"
          >
            <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>
    </div>
  );
};
