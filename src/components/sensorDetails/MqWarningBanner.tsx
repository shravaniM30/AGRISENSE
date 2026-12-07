import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';

export const MqWarningBanner: React.FC = () => {
  return (
    <div className="rounded-2xl bg-amber-50/90 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-700/60 p-5 md:p-6 shadow-soft my-6 transition-all">
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 rounded-xl bg-amber-200/70 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5">
          <AlertTriangle size={22} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <h4 className="text-base font-bold text-amber-950 dark:text-amber-200">
              Sensor Cross-Sensitivity Notice (MQ-135 & MQ-3)
            </h4>
            <span className="px-2 py-0.5 text-xs font-bold uppercase tracking-wider bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-100 rounded-md">
              Scientific Notice
            </span>
          </div>

          <p className="text-sm md:text-base font-medium text-amber-900/90 dark:text-amber-200/90 leading-relaxed">
            &ldquo;MQ sensors are affected by humidity, temperature, and other gases. Their readings
            indicate a possible change in plant condition and should not be treated as a confirmed
            disease diagnosis.&rdquo;
          </p>

          <div className="mt-3 pt-3 border-t border-amber-200/80 dark:border-amber-800/60 text-xs text-amber-800/80 dark:text-amber-300/80 flex items-center gap-2">
            <Info size={14} className="shrink-0" />
            <span>
              Low-cost MOS (Metal-Oxide Semiconductor) sensors provide relative trend patterns.
              Baseline drift compensation and co-monitoring with environmental sensors are essential.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

