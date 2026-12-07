import React from 'react';
import { ShieldAlert, BookOpen, Microscope } from 'lucide-react';

export const AccuracyDisclaimer: React.FC = () => {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-amber-500/10 via-amber-500/5 to-transparent border-2 border-amber-300 dark:border-amber-700/60 p-6 md:p-8 shadow-soft">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 shrink-0 mt-1">
          <ShieldAlert size={28} />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white">
              Educational Scope & Accuracy Disclaimer
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800">
              Prototype Notice
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-amber-200/80 dark:border-amber-800/80 text-amber-950 dark:text-amber-200 font-semibold text-sm md:text-base leading-relaxed mb-4">
            &ldquo;This prototype is for educational monitoring. It does not replace expert plant
            inspection or laboratory disease testing.&rdquo;
          </div>

          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            While tomato plants (<em>Solanum lycopersicum</em>) emit signature volatile bouquets during
            pathogen attacks, low-cost metal-oxide semiconductor (MOS) sensors like MQ-135 and MQ-3
            react to broad classes of gases. Sensor readings represent non-specific physiological
            stress patterns rather than definitive disease diagnoses (such as <em>Phytophthora infestans</em> late blight
            or <em>Ralstonia</em> bacterial wilt).
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/60 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-300">
              <Microscope size={16} className="text-emerald-500 shrink-0" />
              <span>Lab PCR or culturing required for definitive pathology</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/60 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60 text-slate-700 dark:text-slate-300">
              <BookOpen size={16} className="text-indigo-500 shrink-0" />
              <span>Intended for high school/university IoT and agro-tech projects</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
