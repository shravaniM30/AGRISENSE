import React from 'react';
import { Sprout, Cpu, LayoutDashboard, ArrowRight, ArrowDown, Activity, Radio } from 'lucide-react';

export const SystemDiagram: React.FC = () => {
  const steps = [
    {
      id: 'plant',
      title: 'Tomato Plant',
      subtitle: 'Biological Source',
      description: 'Emits stress-induced VOCs (terpenes, GLVs, ethylene) & modifies canopy microclimate.',
      icon: Sprout,
      color: 'bg-emerald-500 text-white shadow-emerald-500/20',
      border: 'border-emerald-200 dark:border-emerald-800',
    },
    {
      id: 'sensors',
      title: 'Gas/VOC Sensors',
      subtitle: 'Transduction Stage',
      description: 'MQ-135, MQ-3 & BME680 detect gas resistance changes; Soil & DHT track environment.',
      icon: Activity,
      color: 'bg-amber-500 text-white shadow-amber-500/20',
      border: 'border-amber-200 dark:border-amber-800',
    },
    {
      id: 'esp32',
      title: 'ESP32 Microcontroller',
      subtitle: 'Edge Acquisition',
      description: 'Samples analog/I2C signals, computes rolling averages, packs JSON telemetry packets.',
      icon: Cpu,
      color: 'bg-indigo-500 text-white shadow-indigo-500/20',
      border: 'border-indigo-200 dark:border-indigo-800',
    },
    {
      id: 'dashboard',
      title: 'Website Dashboard',
      subtitle: 'Real-Time Interface',
      description: 'Multi-parameter pattern analysis, interactive visualizations, and recommended actions.',
      icon: LayoutDashboard,
      color: 'bg-forest-700 text-white shadow-forest-700/20',
      border: 'border-forest-200 dark:border-forest-800',
    },
  ];

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
      <div className="mb-6">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-forest-50 dark:bg-forest-950/80 text-forest-700 dark:text-forest-400 border border-forest-100 dark:border-forest-900">
            <Radio size={18} />
          </div>
          <div>
            <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
              End-to-End IoT Telemetry Architecture
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Flow of biological volatile signals from canopy emission to reactive dashboard
            </p>
          </div>
        </div>
      </div>

      {/* Horizontal Flow on Desktop, Vertical on Mobile */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <div key={step.id} className="relative flex flex-col">
              <div
                className={`flex-1 rounded-2xl bg-slate-50/80 dark:bg-slate-800/60 border ${step.border} p-5 flex flex-col justify-between hover:shadow-md transition-all group`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center shadow-md ${step.color} group-hover:scale-105 transition-transform`}
                    >
                      <Icon size={20} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Stage 0{idx + 1}
                    </span>
                  </div>

                  <h4 className="font-bold text-sm md:text-base text-slate-900 dark:text-white mb-0.5">
                    {step.title}
                  </h4>
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                    {step.subtitle}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
                  {idx === 0 && 'Biological Output'}
                  {idx === 1 && 'Analog & I2C Voltages'}
                  {idx === 2 && 'WiFi / MQTT / JSON'}
                  {idx === 3 && 'Tailwind + React'}
                </div>
              </div>

              {/* Arrow Connector between steps */}
              {idx < steps.length - 1 && (
                <>
                  {/* Desktop arrow (Right) */}
                  <div className="hidden md:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 items-center justify-center text-slate-400 shadow-sm">
                    <ArrowRight size={14} />
                  </div>
                  {/* Mobile arrow (Down) */}
                  <div className="flex md:hidden justify-center py-1 text-slate-400">
                    <ArrowDown size={18} />
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
