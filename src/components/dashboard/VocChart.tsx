import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { usePlant } from '../../context/PlantContext';
import { Wind } from 'lucide-react';
import { Tooltip as UiTooltip, GLOSSARY } from '../common/Tooltip';

export const VocChart: React.FC = () => {
  const { historicalData, darkMode } = usePlant();

  // Format data for 24 hours chart
  const formattedData = historicalData.map((d) => {
    const time = new Date(d.timestamp);
    return {
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      'MQ-135 (Air Quality)': d.mq135,
      'MQ-3 (Ethanol/Alcohols)': d.mq3,
      'BME680 (Total VOC)': d.bme680,
    };
  });

  const gridColor = darkMode ? '#334155' : '#e2e8f0';
  const textColor = darkMode ? '#94a3b8' : '#64748b';

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 md:p-7 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-forest-50 dark:bg-forest-950/80 text-forest-700 dark:text-forest-400 border border-forest-100 dark:border-forest-900">
              <Wind size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
                  Volatile Organic Compounds (VOC) — 24h Trend
                </h3>
                <UiTooltip term="VOC" definition={GLOSSARY['VOC']} />
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Tracking emissions from foliage stress, cellular breakdown, and root respiration
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs self-start sm:self-center">
          <span className="px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
            24-Hour Rolling Window
          </span>
        </div>
      </div>

      <div className="h-72 md:h-80 w-full">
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
            <Line
              type="monotone"
              dataKey="MQ-135 (Air Quality)"
              stroke="#059669" // emerald
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="MQ-3 (Ethanol/Alcohols)"
              stroke="#f59e0b" // amber
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6 }}
            />
            <Line
              type="monotone"
              dataKey="BME680 (Total VOC)"
              stroke="#6366f1" // indigo
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
        <span>Units: MQ-135/MQ-3 in ppm eq. &bull; BME680 in ppb</span>
        <span className="italic text-slate-400">Baseline ranges: MQ-135 &lt;250, MQ-3 &lt;150, TVOC &lt;200</span>
      </div>
    </div>
  );
};
