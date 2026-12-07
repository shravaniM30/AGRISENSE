import React from 'react';
import { usePlant } from '../context/PlantContext';
import { SENSOR_METADATA_LIST, HEALTHY_BASELINE } from '../services/sensorService';
import { SensorDetailCard } from '../components/sensorDetails/SensorDetailCard';
import { MqWarningBanner } from '../components/sensorDetails/MqWarningBanner';
import { ConnectionAlert } from '../components/common/ConnectionAlert';
import { Cpu } from 'lucide-react';

export const SensorDetailsPage: React.FC = () => {
  const { readings } = usePlant();

  const vocSensors = SENSOR_METADATA_LIST.filter((s) => s.category === 'voc');
  const envSensors = SENSOR_METADATA_LIST.filter((s) => s.category === 'environmental');

  return (
    <div className="space-y-8 animate-fadeIn">
      <ConnectionAlert />

      {/* Header title */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <Cpu size={18} />
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Sensor Technical Profiles & Characterization
          </h2>
        </div>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
          In-depth telemetry breakdown, operating ranges, and biological significance for each sensing node
        </p>
      </div>

      {/* Mandatory Scientific Warning for MQ Sensors */}
      <MqWarningBanner />

      {/* Gas & VOC Sensors Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <span>Gas & Volatile Organic Compound (VOC) Sensors</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
              3 Nodes
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vocSensors.map((meta) => (
            <SensorDetailCard
              key={meta.id}
              metadata={meta}
              value={readings[meta.id]}
              baseline={HEALTHY_BASELINE[meta.id]}
            />
          ))}
        </div>
      </div>

      {/* Environmental & Microclimate Sensors Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <span>Substrate & Canopy Environmental Sensors</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
              4 Nodes
            </span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
          {envSensors.map((meta) => (
            <SensorDetailCard
              key={meta.id}
              metadata={meta}
              value={readings[meta.id]}
              baseline={HEALTHY_BASELINE[meta.id]}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
