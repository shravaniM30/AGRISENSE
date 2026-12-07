import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Clock,
  Sparkles,
  ClipboardList,
  HelpCircle,
} from 'lucide-react';
import { usePlant } from '../../context/PlantContext';
import { Tooltip, GLOSSARY } from '../common/Tooltip';

export const HealthSummaryCard: React.FC = () => {
  const { assessment, lastUpdated, settings } = usePlant();

  // Status visual configurations
  const statusTheme = {
    healthy: {
      border: 'border-emerald-200 dark:border-emerald-800/80',
      badgeBg: 'bg-emerald-500 text-white',
      cardBg: 'bg-gradient-to-br from-emerald-500/10 via-white to-forest-50/50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900',
      icon: CheckCircle2,
      iconColor: 'text-emerald-500',
      textColor: 'text-emerald-900 dark:text-emerald-200',
      ringColor: 'stroke-emerald-500',
      glow: 'shadow-emerald-500/10',
    },
    stress: {
      border: 'border-amber-200 dark:border-amber-800/80',
      badgeBg: 'bg-amber-500 text-white',
      cardBg: 'bg-gradient-to-br from-amber-500/10 via-white to-amber-50/40 dark:from-amber-950/40 dark:via-slate-900 dark:to-slate-900',
      icon: AlertTriangle,
      iconColor: 'text-amber-500',
      textColor: 'text-amber-900 dark:text-amber-200',
      ringColor: 'stroke-amber-500',
      glow: 'shadow-amber-500/10',
    },
    critical: {
      border: 'border-rose-200 dark:border-rose-800/80',
      badgeBg: 'bg-rose-500 text-white',
      cardBg: 'bg-gradient-to-br from-rose-500/10 via-white to-rose-50/40 dark:from-rose-950/40 dark:via-slate-900 dark:to-slate-900',
      icon: AlertOctagon,
      iconColor: 'text-rose-500',
      textColor: 'text-rose-900 dark:text-rose-200',
      ringColor: 'stroke-rose-500',
      glow: 'shadow-rose-500/10',
    },
  };

  const theme = statusTheme[assessment.status] || statusTheme.healthy;
  const StatusIcon = theme.icon;

  const timeDiffMinutes = Math.floor((new Date().getTime() - lastUpdated.getTime()) / 60000);
  const formattedTime =
    timeDiffMinutes < 1 ? 'Just now' : `${timeDiffMinutes} min${timeDiffMinutes > 1 ? 's' : ''} ago`;

  return (
    <div
      className={`rounded-3xl border ${theme.border} ${theme.cardBg} p-6 md:p-8 shadow-soft ${theme.glow} transition-all duration-300 relative overflow-hidden`}
    >
      {/* Background soft botanical watermark */}
      <div className="absolute -right-10 -bottom-10 opacity-5 dark:opacity-10 pointer-events-none select-none text-slate-900 dark:text-white">
        <StatusIcon size={260} />
      </div>

      <div className="relative z-10">
        {/* Top Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200/70 dark:border-slate-800">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Current Plant Status
              </span>
              <span className="text-slate-300 dark:text-slate-700">•</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {settings.plantName} ({settings.growthStage})
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2 rounded-2xl bg-white dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-700 shrink-0">
                <StatusIcon size={32} className={theme.iconColor} />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white capitalize">
                  {assessment.status === 'healthy'
                    ? 'Healthy'
                    : assessment.status === 'stress'
                    ? 'Possible Stress'
                    : 'Critical Condition'}
                </h2>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                  {assessment.title}
                </p>
              </div>
            </div>
          </div>

          {/* Prototype Confidence Score & Timestamp */}
          <div className="flex items-center gap-4 self-start md:self-center bg-white/80 dark:bg-slate-800/80 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm backdrop-blur-sm">
            {/* Circular score ring */}
            <div className="relative w-14 h-14 flex items-center justify-center shrink-0">
              <svg className="w-14 h-14 -rotate-90">
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  className="stroke-slate-200 dark:stroke-slate-700"
                  strokeWidth="5"
                  fill="none"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="23"
                  className={theme.ringColor}
                  strokeWidth="5"
                  fill="none"
                  strokeDasharray="144.5"
                  strokeDashoffset={144.5 - (144.5 * assessment.score) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute text-center">
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  {assessment.score}%
                </span>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1">
                <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Confidence Score
                </span>
                <span
                  title="Confidence indicator calculated from multi-sensor anomaly corroboration. High score indicates multiple sensors agree on the physiological pattern."
                  className="text-slate-400 cursor-help"
                >
                  <HelpCircle size={12} />
                </span>
              </div>
              <span className="inline-block text-[10px] font-medium text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60 px-1.5 py-0.5 rounded border border-amber-200/60 dark:border-amber-900/60 mt-0.5">
                Experimental Prototype Score
              </span>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                <Clock size={11} />
                <span>Updated {formattedTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content: Health Analysis & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          {/* Health Analysis Panel */}
          <div className="rounded-2xl bg-white/80 dark:bg-slate-800/80 p-5 border border-slate-200/70 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <Sparkles size={16} className="text-emerald-500" />
                  Health Analysis
                </h3>
                <span className="text-xs text-slate-400">Multi-Sensor Synthesis</span>
              </div>

              <p className="text-sm md:text-base leading-relaxed text-slate-700 dark:text-slate-200 font-medium">
                "{assessment.summary}"
              </p>

              {assessment.contributingFactors.length > 0 && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60">
                  <h4 className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                    Contributing Pattern Indicators:
                  </h4>
                  <ul className="space-y-1.5">
                    {assessment.contributingFactors.map((factor, idx) => (
                      <li
                        key={idx}
                        className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <span>{factor}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span>Multi-sensor baseline comparison</span>
              <Tooltip
                term="Baseline"
                definition={GLOSSARY['Baseline']}
              />
            </div>
          </div>

          {/* Recommended Actions */}
          <div className="rounded-2xl bg-white/80 dark:bg-slate-800/80 p-5 border border-slate-200/70 dark:border-slate-700/60 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-2">
                  <ClipboardList size={16} className="text-emerald-600" />
                  Recommended Actions
                </h3>
                <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  Targeted Guidance
                </span>
              </div>

              <div className="space-y-2.5">
                {assessment.recommendations.map((action, idx) => (
                  <label
                    key={idx}
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <span className="text-xs md:text-sm text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors leading-snug">
                      {action}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 text-[11px] text-slate-500 dark:text-slate-400 italic">
              Note: Observe plant response after 2–4 hours following any intervention.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
