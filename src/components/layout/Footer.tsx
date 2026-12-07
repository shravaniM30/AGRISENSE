import React from 'react';
import { Sprout, ShieldAlert, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
                <Sprout size={18} />
              </div>
              <span className="font-bold text-slate-800 dark:text-slate-100">
                Tomato Health Monitor
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              An educational IoT platform leveraging multi-sensor volatile organic compound (VOC)
              and microclimate telemetry to detect early plant physiological stress patterns.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3">
              <Cpu size={14} className="text-emerald-500" />
              Sensor Array Architecture
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Equipped with MQ-135, MQ-3, and BME680 gas/VOC detectors paired with capacitive soil
              moisture, DHT/temperature, and ambient light sensors connected via an ESP32 microcontroller.
            </p>
          </div>

          <div>
            <div className="flex items-center gap-1.5 font-semibold text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-3">
              <ShieldAlert size={14} />
              Educational & Scientific Scope
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              This prototype provides pattern-based stress indicators. It does not replace expert
              agronomic inspection, visual scouting, or laboratory diagnostic pathology.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400 dark:text-slate-500">
          <div>
            Student IoT Engineering Project &copy; {new Date().getFullYear()} — Plant Health Telemetry Lab
          </div>
          <div className="flex items-center gap-1">
            <span>Built with React, Tailwind CSS & Recharts</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
