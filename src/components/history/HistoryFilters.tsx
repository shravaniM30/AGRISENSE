import React from 'react';
import { TimeFilter } from '../../types/sensor';
import { usePlant } from '../../context/PlantContext';
import { Download, Calendar } from 'lucide-react';
import { exportToCsv } from '../../services/exportService';

export const HistoryFilters: React.FC = () => {
  const { historyFilter, setHistoryFilter, historicalData } = usePlant();

  const filterOptions: { id: TimeFilter; label: string; sub: string }[] = [
    { id: '24h', label: 'Last 24 Hours', sub: 'Hourly intervals' },
    { id: '7d', label: 'Last 7 Days', sub: '6-hour aggregates' },
    { id: '30d', label: 'Last 30 Days', sub: 'Daily telemetry' },
  ];

  const handleExportCsv = () => {
    const filename = `tomato_telemetry_${historyFilter}_${new Date().toISOString().slice(0, 10)}.csv`;
    exportToCsv(historicalData, filename);
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft">
      {/* Time Window Tabs */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mr-2 font-medium">
          <Calendar size={15} className="text-emerald-500" />
          <span>Time Range:</span>
        </div>

        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
          {filterOptions.map((opt) => {
            const isActive = historyFilter === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setHistoryFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Export to CSV Button */}
      <button
        onClick={handleExportCsv}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs md:text-sm font-semibold bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-sm shadow-emerald-500/20 transition-all self-start sm:self-auto"
      >
        <Download size={15} />
        <span>Export to CSV ({historicalData.length} Records)</span>
      </button>
    </div>
  );
};
