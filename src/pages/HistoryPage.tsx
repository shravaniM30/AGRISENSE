import React from 'react';
import { HistoryFilters } from '../components/history/HistoryFilters';
import { HistoryChart } from '../components/history/HistoryChart';
import { HistoryTable } from '../components/history/HistoryTable';
import { ConnectionAlert } from '../components/common/ConnectionAlert';
import { History } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <ConnectionAlert />

      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <History size={18} />
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Historical Sensor Telemetry & Audit Log
          </h2>
        </div>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
          Analyze longitudinal patterns across 24-hour, 7-day, and 30-day monitoring intervals
        </p>
      </div>

      {/* Filter and Export Toolbar */}
      <HistoryFilters />

      {/* Multi-parameter interactive Chart */}
      <HistoryChart />

      {/* Detailed Records Data Table */}
      <HistoryTable />
    </div>
  );
};
