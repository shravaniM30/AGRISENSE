import React from 'react';
import { GeneralSettings } from '../components/settings/GeneralSettings';
import { ThresholdSettings } from '../components/settings/ThresholdSettings';
import { SimulationSettings } from '../components/settings/SimulationSettings';
import { Settings as SettingsIcon } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <SettingsIcon size={18} />
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            System Configuration & Calibration
          </h2>
        </div>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
          Manage specimen identity, measurement scales, telemetry alert thresholds, and simulation parameters
        </p>
      </div>

      {/* 1. General Profile & Unit Preferences */}
      <GeneralSettings />

      {/* 2. Threshold Limits & Alerts */}
      <ThresholdSettings />

      {/* 3. Hardware Simulation Engine & Connection Testing */}
      <SimulationSettings />
    </div>
  );
};

