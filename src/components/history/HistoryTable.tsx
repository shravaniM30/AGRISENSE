import React, { useState } from 'react';
import { usePlant } from '../../context/PlantContext';
import { StatusBadge } from '../common/StatusBadge';
import { Download, ChevronLeft, ChevronRight, Table as TableIcon } from 'lucide-react';
import { exportToCsv } from '../../services/exportService';

export const HistoryTable: React.FC = () => {
  const { historicalData, historyFilter, settings } = usePlant();
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<'all' | 'healthy' | 'stress' | 'critical'>('all');
  const itemsPerPage = 8;

  // Filter data by status if selected
  const filteredData = historicalData.filter((item) => {
    if (statusFilter === 'all') return true;
    return item.healthStatus === statusFilter;
  });

  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;
  const currentItems = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleExportCsv = () => {
    const filename = `tomato_data_log_${historyFilter}_${new Date().toISOString().slice(0, 10)}.csv`;
    exportToCsv(filteredData, filename);
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 shadow-soft overflow-hidden">
      {/* Table Header Controls */}
      <div className="p-5 md:p-6 border-b border-slate-200/90 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-forest-50 dark:bg-forest-950/80 text-forest-700 dark:text-forest-400 border border-forest-100 dark:border-forest-900">
            <TableIcon size={18} />
          </div>
          <div>
            <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
              Telemetry Telemetry Log
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Showing recorded sensor packets for window: {historyFilter}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Status filter dropdown */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-medium">Status Filter:</span>
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as any);
                setCurrentPage(1);
              }}
              className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/40"
            >
              <option value="all">All Records ({historicalData.length})</option>
              <option value="healthy">Healthy Only</option>
              <option value="stress">Possible Stress Only</option>
              <option value="critical">Critical Only</option>
            </select>
          </div>

          <button
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-colors shadow-sm"
          >
            <Download size={13} />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Table Element */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs md:text-sm">
          <thead className="bg-slate-50/80 dark:bg-slate-800/60 text-slate-500 dark:text-slate-400 uppercase tracking-wider text-[11px] font-semibold border-b border-slate-200/90 dark:border-slate-800">
            <tr>
              <th className="py-3.5 px-4">Timestamp</th>
              <th className="py-3.5 px-4">Health Status</th>
              <th className="py-3.5 px-4">BME680 VOC</th>
              <th className="py-3.5 px-4">MQ-135</th>
              <th className="py-3.5 px-4">MQ-3</th>
              <th className="py-3.5 px-4">Soil Moisture</th>
              <th className="py-3.5 px-4">Temperature</th>
              <th className="py-3.5 px-4">Humidity</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {currentItems.length > 0 ? (
              currentItems.map((row, idx) => {
                const date = new Date(row.timestamp);
                const timeStr = date.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit',
                });
                const dateStr = date.toLocaleDateString([], {
                  month: 'short',
                  day: 'numeric',
                });

                const temp =
                  settings.tempUnit === 'F'
                    ? `${((row.temperature * 9) / 5 + 32).toFixed(1)} °F`
                    : `${row.temperature.toFixed(1)} °C`;

                return (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-3 px-4 font-medium text-slate-800 dark:text-slate-200 whitespace-nowrap">
                      <div>{timeStr}</div>
                      <div className="text-[10px] text-slate-400">{dateStr}</div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <StatusBadge status={row.healthStatus} size="sm" />
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                      {row.bme680} <span className="text-[10px] text-slate-400">ppb</span>
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                      {row.mq135} <span className="text-[10px] text-slate-400">ppm</span>
                    </td>
                    <td className="py-3 px-4 font-mono font-medium text-slate-700 dark:text-slate-300">
                      {row.mq3} <span className="text-[10px] text-slate-400">ppm</span>
                    </td>
                    <td className="py-3 px-4 font-medium">
                      <span
                        className={`inline-block px-2 py-0.5 rounded text-xs ${
                          row.soilMoisture < 35
                            ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 font-bold'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {row.soilMoisture}%
                      </span>
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">
                      {temp}
                    </td>
                    <td className="py-3 px-4 font-medium text-slate-700 dark:text-slate-300">
                      {row.humidity}%
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={8} className="py-8 text-center text-slate-400">
                  No records match the selected status filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="p-4 border-t border-slate-200/90 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
          {Math.min(currentPage * itemsPerPage, filteredData.length)} of {filteredData.length}{' '}
          entries
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <span className="font-semibold text-slate-700 dark:text-slate-200">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
