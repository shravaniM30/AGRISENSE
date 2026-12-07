import React from 'react';
import {
  Wind,
  Activity,
  Sparkles,
  Thermometer,
  Droplets,
  Sprout,
  Sun,
  ArrowUpRight,
  ArrowDownRight,
  Minus,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Info,
} from 'lucide-react';
import { SensorMetadata } from '../../types/sensor';
import { usePlant } from '../../context/PlantContext';
import { Tooltip, GLOSSARY } from '../common/Tooltip';

interface SensorDetailCardProps {
  metadata: SensorMetadata;
  value: number;
  baseline: number;
}

const iconMap: Record<string, React.ElementType> = {
  Wind,
  Activity,
  Sparkles,
  Thermometer,
  Droplets,
  Sprout,
  Sun,
};

export const SensorDetailCard: React.FC<SensorDetailCardProps> = ({
  metadata,
  value,
  baseline,
}) => {
  const { settings } = usePlant();
  const IconComponent = iconMap[metadata.icon] || Activity;

  // Handle unit conversions
  let displayValue = value;
  let displayUnit = metadata.unit;
  let displayRange = metadata.normalRange;

  if (metadata.id === 'temperature' && settings.tempUnit === 'F') {
    displayValue = parseFloat(((value * 9) / 5 + 32).toFixed(1));
    displayUnit = '°F';
    displayRange = '68 – 82 °F';
  } else if (metadata.id === 'light' && settings.lightUnit === 'fc') {
    displayValue = Math.round(value * 0.0929);
    displayUnit = 'fc';
    displayRange = '55 – 110 fc';
  }

  // Calculate deviations
  const isElevated = value > metadata.maxNormal;
  const isDepressed = value < metadata.minNormal;
  const diffPercent = Math.round(((value - baseline) / (baseline || 1)) * 100);

  // Status configuration
  let statusText = 'Normal Range';
  let StatusIcon = CheckCircle2;
  let statusColor =
    'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';

  if (isElevated) {
    statusText = metadata.id === 'soilMoisture' ? 'High Moisture' : 'Elevated Reading';
    StatusIcon = AlertTriangle;
    statusColor =
      'text-amber-700 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800';
  } else if (isDepressed) {
    statusText = metadata.id === 'soilMoisture' ? 'Low Moisture (Dry)' : 'Below Target';
    StatusIcon = AlertTriangle;
    statusColor =
      'text-amber-700 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800';
  }

  // Critical checks
  if (
    (metadata.id === 'soilMoisture' && value < 20) ||
    (metadata.id === 'mq135' && value > 450) ||
    (metadata.id === 'bme680' && value > 400)
  ) {
    statusText = 'Critical Alert';
    StatusIcon = AlertOctagon;
    statusColor =
      'text-rose-700 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200 dark:border-rose-800';
  }

  // Calculate visual gauge percentage (clamped 0 to 100)
  const visualMax = metadata.maxNormal * 1.6;
  const gaugePercent = Math.min(100, Math.max(5, Math.round((value / visualMax) * 100)));
  const normalMinPercent = Math.round((metadata.minNormal / visualMax) * 100);
  const normalMaxPercent = Math.round((metadata.maxNormal / visualMax) * 100);

  // Glossary tooltip lookup
  const glossaryKey =
    metadata.id === 'mq135'
      ? 'MQ-135'
      : metadata.id === 'mq3'
      ? 'MQ-3'
      : metadata.id === 'bme680'
      ? 'BME680'
      : null;

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between">
      <div>
        {/* Header Row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-forest-50 dark:bg-forest-950/80 text-forest-700 dark:text-forest-400 border border-forest-100 dark:border-forest-900">
              <IconComponent size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base text-slate-900 dark:text-white">
                  {metadata.name}
                </h3>
                {glossaryKey && GLOSSARY[glossaryKey] && (
                  <Tooltip term={glossaryKey} definition={GLOSSARY[glossaryKey]} />
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {metadata.shortLabel}
              </p>
            </div>
          </div>

          <div
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold shrink-0 ${statusColor}`}
          >
            <StatusIcon size={14} />
            <span>{statusText}</span>
          </div>
        </div>

        {/* Value and Trend Indicator */}
        <div className="flex items-baseline justify-between mt-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
          <div>
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Current Telemetry
            </span>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white">
                {displayValue}
              </span>
              <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">
                {displayUnit}
              </span>
            </div>
          </div>

          {/* Small trend indicator */}
          <div className="text-right">
            <span className="text-xs font-medium text-slate-400 block mb-0.5">
              Trend vs Baseline
            </span>
            <div className="inline-flex items-center gap-1 text-xs md:text-sm font-bold">
              {diffPercent > 0 ? (
                <span className="text-amber-600 dark:text-amber-400 inline-flex items-center">
                  <ArrowUpRight size={16} />+{diffPercent}%
                </span>
              ) : diffPercent < 0 ? (
                <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center">
                  <ArrowDownRight size={16} />
                  {diffPercent}%
                </span>
              ) : (
                <span className="text-slate-400 inline-flex items-center">
                  <Minus size={16} /> 0%
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Range Gauge Bar */}
        <div className="mt-5">
          <div className="flex justify-between items-center text-xs mb-1.5 font-medium text-slate-500 dark:text-slate-400">
            <span>Reference Range</span>
            <span className="text-slate-700 dark:text-slate-200 font-semibold">{displayRange}</span>
          </div>
          <div className="relative w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            {/* Target zone highlighted in light green */}
            <div
              className="absolute top-0 bottom-0 bg-emerald-200/70 dark:bg-emerald-900/60"
              style={{
                left: `${normalMinPercent}%`,
                width: `${normalMaxPercent - normalMinPercent}%`,
              }}
            />
            {/* Current value pin/bar */}
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                isElevated || isDepressed
                  ? 'bg-amber-500'
                  : 'bg-emerald-600'
              }`}
              style={{ width: `${gaugePercent}%` }}
            />
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          <p>{metadata.explanation}</p>
        </div>
      </div>

      {/* Broad-response sensor callout badge */}
      {metadata.isBroadResponse && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300 bg-amber-100/70 dark:bg-amber-950/60 px-2.5 py-1 rounded-lg border border-amber-200 dark:border-amber-800/60">
            <Info size={12} />
            Broad-Response MOS Sensor
          </span>
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            Cross-sensitive to humidity & temp
          </span>
        </div>
      )}
    </div>
  );
};

