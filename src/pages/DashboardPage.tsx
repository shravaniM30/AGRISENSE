import React from 'react';
import { usePlant } from '../context/PlantContext';
import { SENSOR_METADATA_LIST, HEALTHY_BASELINE } from '../services/sensorService';
import { ConnectionAlert } from '../components/common/ConnectionAlert';
import { HealthSummaryCard } from '../components/dashboard/HealthSummaryCard';
import { MetricCard } from '../components/common/MetricCard';
import { VocChart } from '../components/dashboard/VocChart';
import { EnvChart } from '../components/dashboard/EnvChart';
import { QuickSimBar } from '../components/dashboard/QuickSimBar';
import { Layers } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { readings } = usePlant();

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* ESP32 Disconnect Alert Banner if offline */}
      <ConnectionAlert />

      {/* Main Health Status Hero Card */}
      <HealthSummaryCard />

      {/* Action Controls & Simulation Quick-bar */}
      <QuickSimBar />

      {/* Sensor Metric Cards Grid (7 Sensors) */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
              <Layers size={16} />
            </div>
            <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
              Live Sensor Telemetry Array
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-medium">7 Active Monitoring Nodes</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-5">
          {SENSOR_METADATA_LIST.map((meta) => (
            <MetricCard
              key={meta.id}
              metadata={meta}
              value={readings[meta.id]}
              baseline={HEALTHY_BASELINE[meta.id]}
            />
          ))}
        </div>
      </div>

      {/* Responsive Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
        {/* Large 24h VOC Readings Chart */}
        <VocChart />

        {/* Soil Moisture and Temperature Dual Chart */}
        <EnvChart />
      </div>
    </div>
  );
};
