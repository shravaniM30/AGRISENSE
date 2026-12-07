import React from 'react';
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { usePlant } from '../../context/PlantContext';
import { Droplets } from 'lucide-react';

export const EnvChart: React.FC = () => {
  const { historicalData, darkMode, settings } = usePlant();

  const formattedData = historicalData.map((d) => {
    const time = new Date(d.timestamp);
    const temp =
      settings.tempUnit === 'F'
        ? parseFloat(((d.temperature * 9) / 5 + 32).toFixed(1))
        : d.temperature;

    return {
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      'Soil Moisture (%)': d.soilMoisture,
      [`Temperature (${settings.tempUnit === 'F' ? '°F' : '°C'})`]: temp,
    };
  });

  const gridColor = darkMode ? '#334155' : '#e2e8f0';
  const textColor = darkMode ? '#94a3b8' : '#64748b';
  const tempKey = `Temperature (${settings.tempUnit === 'F' ? '°F' : '°C'})`;

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 md:p-7 shadow-soft">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900">
            <Droplets size={18} />
          </div>
          <div>
            <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
              Substrate Moisture & Canopy Temperature
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Correlating irrigation levels with ambient heat stress
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
            Soil Moisture
          </span>
          <span className="text-slate-300 dark:text-slate-700">&bull;</span>
          <span className="inline-flex items-center gap-1 text-rose-500 dark:text-rose-400 font-medium">
            <span className="w-2 h-2 rounded-full bg-rose-500"></span>
            Temperature
          </span>
        </div>
      </div>

      <div className="h-72 md:h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={formattedData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
            <defs>
              <linearGradient id="moistureGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} opacity={0.6} />
            <XAxis
              dataKey="time"
              stroke={textColor}
              fontSize={11}
              tickLine={false}
              dy={8}
            />
            {/* Left Y Axis for Soil Moisture (%) */}
            <YAxis
              yAxisId="left"
              stroke={textColor}
              fontSize={11}
              tickLine={false}
              dx={-5}
              domain={[0, 100]}
              unit="%"
            />
            {/* Right Y Axis for Temperature */}
            <YAxis
              yAxisId="right"
              orientation="right"
              stroke={textColor}
              fontSize={11}
              tickLine={false}
              dx={5}
              domain={settings.tempUnit === 'F' ? [50, 105] : [15, 42]}
              unit={settings.tempUnit === 'F' ? '°F' : '°C'}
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
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="Soil Moisture (%)"
              stroke="#2563eb" // blue
              fillOpacity={1}
              fill="url(#moistureGradient)"
              strokeWidth={2}
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey={tempKey}
              stroke="#f43f5e" // rose
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
        <span>Soil Target Range: 55% – 80% &bull; Temperature Target: 20°C – 28°C (68°F – 82°F)</span>
        <span className="text-amber-600 dark:text-amber-400 font-medium">
          Drought threshold: &lt;35% moisture
        </span>
      </div>
    </div>
  );
};
