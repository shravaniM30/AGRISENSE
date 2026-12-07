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
} from 'lucide-react';
import { SensorMetadata } from '../../types/sensor';
import { Tooltip, GLOSSARY } from './Tooltip';
import { usePlant } from '../../context/PlantContext';

interface MetricCardProps {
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

export const MetricCard: React.FC<MetricCardProps> = ({ metadata, value, baseline }) => {
  const { settings } = usePlant();
  const IconComponent = iconMap[metadata.icon] || Activity;

  // Handle temperature conversion
  let displayValue = value;
  let displayUnit = metadata.unit;

  if (metadata.id === 'temperature' && settings.tempUnit === 'F') {
    displayValue = parseFloat(((value * 9) / 5 + 32).toFixed(1));
    displayUnit = '°F';
  } else if (metadata.id === 'light' && settings.lightUnit === 'fc') {
    displayValue = Math.round(value * 0.0929);
    displayUnit = 'fc';
  }

  // Calculate deviation from normal range
  const isElevated = value > metadata.maxNormal;
  const isDepressed = value < metadata.minNormal;
  const percentDiff = Math.round(((value - baseline) / (baseline || 1)) * 100);

  // Status styling
  let statusBadge = 'Normal';
  let statusColor = 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';

  if (isElevated) {
    statusBadge = metadata.id === 'soilMoisture' ? 'High Moisture' : 'Elevated';
    statusColor = 'text-amber-700 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800';
  } else if (isDepressed) {
    statusBadge = metadata.id === 'soilMoisture' ? 'Dry / Low' : 'Low';
    statusColor = 'text-amber-700 bg-amber-50 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200 dark:border-amber-800';
  }

  // Extreme condition
  if (
    (metadata.id === 'soilMoisture' && value < 20) ||
    (metadata.id === 'mq135' && value > 450) ||
    (metadata.id === 'temperature' && value > 34)
  ) {
    statusBadge = 'Alert';
    statusColor = 'text-rose-700 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200 dark:border-rose-800';
  }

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
    <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 shadow-soft hover:shadow-soft-lg transition-all duration-200 flex flex-col justify-between group">
      {/* Top Header */}
      <div>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-xl bg-forest-50 dark:bg-forest-950/80 text-forest-700 dark:text-forest-400 border border-forest-100 dark:border-forest-900 group-hover:scale-105 transition-transform">
              <IconComponent size={20} />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100 leading-tight">
                  {metadata.name}
                </h3>
                {glossaryKey && GLOSSARY[glossaryKey] && (
                  <Tooltip term={glossaryKey} definition={GLOSSARY[glossaryKey]} />
                )}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">{metadata.shortLabel}</p>
            </div>
          </div>

          <span
            className={`text-xs px-2 py-0.5 rounded-full border font-medium whitespace-nowrap shrink-0 ${statusColor}`}
          >
            {statusBadge}
          </span>
        </div>

        {/* Value and Unit */}
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {displayValue}
          </span>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {displayUnit}
          </span>
        </div>
      </div>

      {/* Footer Info */}
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs flex items-center justify-between text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1">
          <span className="text-slate-400 dark:text-slate-500">Ref:</span>
          <span className="font-medium text-slate-600 dark:text-slate-300">
            {metadata.id === 'temperature' && settings.tempUnit === 'F'
              ? '68 – 82 °F'
              : metadata.normalRange}
          </span>
        </div>

        <div className="flex items-center gap-1 font-medium">
          {percentDiff > 0 ? (
            <span className="text-amber-600 dark:text-amber-400 inline-flex items-center">
              <ArrowUpRight size={13} />+{percentDiff}%
            </span>
          ) : percentDiff < 0 ? (
            <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center">
              <ArrowDownRight size={13} />
              {percentDiff}%
            </span>
          ) : (
            <span className="text-slate-400 inline-flex items-center">
              <Minus size={13} />0%
            </span>
          )}
          <span className="text-slate-400 dark:text-slate-500 text-[10px]">vs base</span>
        </div>
      </div>

      {/* Broad response indicator banner */}
      {metadata.isBroadResponse && (
        <div className="mt-2 text-[10px] text-amber-700/80 dark:text-amber-400/80 bg-amber-50/70 dark:bg-amber-950/40 rounded px-1.5 py-0.5 inline-block self-start font-medium border border-amber-200/50 dark:border-amber-900/50">
          Broad-response MOS sensor
        </div>
      )}
    </div>
  );
};
