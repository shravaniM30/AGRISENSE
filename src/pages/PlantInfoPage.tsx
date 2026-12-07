import React from 'react';
import { SystemDiagram } from '../components/plantInfo/SystemDiagram';
import { VocEducation } from '../components/plantInfo/VocEducation';
import { AccuracyDisclaimer } from '../components/plantInfo/AccuracyDisclaimer';
import { BookOpen, Sprout } from 'lucide-react';

export const PlantInfoPage: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <BookOpen size={18} />
          </div>
          <h2 className="text-xl md:text-2xl font-black tracking-tight text-slate-900 dark:text-white">
            Tomato Plant Biology & Scientific Principles
          </h2>
        </div>
        <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
          Educational guide to plant volatiles, stress physiology, and IoT system architecture
        </p>
      </div>

      {/* Safety & Accuracy Disclaimer (Prominent) */}
      <AccuracyDisclaimer />

      {/* Visual System Architecture Diagram */}
      <SystemDiagram />

      {/* Deep Educational Content on VOCs & Stress Factors */}
      <VocEducation />

      {/* Quick Agronomic Reference Table for Tomato Plants */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
        <h4 className="font-bold text-base md:text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <Sprout size={18} className="text-emerald-500" />
          Optimal Agronomic Guidelines for <em>Solanum lycopersicum</em>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Canopy Temperature
            </span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">20 – 28 °C</span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Night: 16–18°C &bull; Day: 22–27°C. Heat stress initiates above 30°C.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Substrate Moisture
            </span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">60 – 80 %</span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Avoid saturation &gt;85% to preserve oxygen and avoid dry dips &lt;35%.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Relative Humidity
            </span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">50 – 70 %</span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              &gt;80% promotes fungal blight (Botrytis). &lt;40% accelerates transpirational stress.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold uppercase text-slate-400 block mb-1">
              Photosynthetic Light
            </span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">700 – 1200 lux</span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              14–16 hours daily photoperiod recommended for healthy fruit set.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
