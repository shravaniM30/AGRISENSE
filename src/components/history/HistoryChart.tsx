import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { usePlant } from '../../context/PlantContext';
import { Activity } from 'lucide-react';

export const HistoryChart: React.FC = () => {
  const { historicalData, darkMode, historyFilter, settings } = usePlant();
  const [metricView, setMetricView] = useState<'all' | 'voc' | 'environmental'>('all');

  const formattedData = historicalData.map((d) => {
    const date = new Date(d.timestamp);
    const timeLabel =
      historyFilter === '30d'
        ? date.toLocaleDateString([], { month: 'short', day: 'numeric' })
        : historyFilter === '7d'
        ? `${date.toLocaleDateString([], { weekday: 'short' })} ${date.getHours()}:00`
        : date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const temp =
      settings.tempUnit === 'F'
        ? parseFloat(((d.temperature * 9) / 5 + 32).toFixed(1))
        : d.temperature;

    return {
      time: timeLabel,
      'MQ-135 (ppm)': d.mq135,
      'MQ-3 (ppm)': d.mq3,
      'BME680 (ppb)': d.bme680,
      'Soil Moisture (%)': d.soilMoisture,
      [`Temp (${settings.tempUnit === 'F' ? '°F' : '°C'})`]: temp,
      'Humidity (%)': d.humidity,
    };
  });

  const gridColor = darkMode ? '#334155' : '#e2e8f0';
  const textColor = darkMode ? '#94a3b8' : '#64748b';
  const tempKey = `Temp (${settings.tempUnit === 'F' ? '°F' : '°C'})`;

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 md:p-7 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-forest-50 dark:bg-forest-950/80 text-forest-700 dark:text-forest-400 border border-forest-100 dark:border-forest-900">
            <Activity size={18} />
          </div>
          <div>
            <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
              Multi-Parameter Historical Progression
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Correlating physiological VOC emissions against environmental parameters
            </p>
          </div>
        </div>

        {/* Series Group Selector */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
          <button
            onClick={() => setMetricView('all')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              metricView === 'all'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            All Sensors
          </button>
          <button
            onClick={() => setMetricView('voc')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              metricView === 'voc'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            VOC Sensors Only
          </button>
          <button
            onClick={() => setMetricView('environmental')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              metricView === 'environmental'
                ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Environment Only
          </button>
        </div>
      </div>

      <div className="h-80 md:h-96 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={formattedData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.6} />
            <XAxis
              dataKey="time"
              stroke={textColor}
              fontSize={11}
              tickLine={false}
              dy={8}
            />
            <YAxis
              stroke={textColor}
              fontSize={11}
              tickLine={false}
              dx={-5}
              domain={['auto', 'auto']}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: darkMode ? '#1e293b' : '#ffffff',
                borderColor: darkMode ? '#334155' : '#e2e8f0',
                borderRadius: '1rem',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                fontSize: '12px',
                color: darkMode ? '#f8fafc' : '#0f172a',
              }}
            />
            <Legend
              wrapperStyle={{
                paddingTop: '16px',
                fontSize: '12px',
              }}
            />

            {(metricView === 'all' || metricView === 'voc') && (
              <>
                <Line
                  type="monotone"
                  dataKey="MQ-135 (ppm)"
                  stroke="#059669"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="MQ-3 (ppm)"
                  stroke="#d97706"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="BME680 (ppb)"
                  stroke="#7c3aed"
                  strokeWidth={2.2}
                  dot={false}
                />
              </>
            )}

            {(metricView === 'all' || metricView === 'environmental') && (
              <>
                <Line
                  type="monotone"
                  dataKey="Soil Moisture (%)"
                  stroke="#2563eb"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey={tempKey}
                  stroke="#e11d48"
                  strokeWidth={2.2}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="Humidity (%)"
                  stroke="#06b6d4"
                  strokeWidth={2}
                  strokeDasharray="4 4"
                  dot={false}
                />
              </>
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
