import React from 'react';
import { HealthStatus } from '../../types/sensor';
import { CheckCircle2, AlertTriangle, AlertOctagon } from 'lucide-react';

interface StatusBadgeProps {
  status: HealthStatus;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  showIcon = true,
  className = '',
}) => {
  const configs = {
    healthy: {
      label: 'Healthy',
      bg: 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-800',
      dot: 'bg-emerald-500',
      icon: CheckCircle2,
    },
    stress: {
      label: 'Possible Stress',
      bg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-300 dark:border-amber-800',
      dot: 'bg-amber-500',
      icon: AlertTriangle,
    },
    critical: {
      label: 'Critical',
      bg: 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-800',
      dot: 'bg-rose-500',
      icon: AlertOctagon,
    },
  };

  const config = configs[status] || configs.healthy;
  const Icon = config.icon;

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 gap-1',
    md: 'text-xs md:text-sm px-2.5 py-1 gap-1.5 font-medium',
    lg: 'text-sm md:text-base px-3.5 py-1.5 gap-2 font-semibold',
  };

  const iconSizes = {
    sm: 12,
    md: 15,
    lg: 18,
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-sm transition-colors duration-200 ${config.bg} ${sizeClasses[size]} ${className}`}
    >
      {showIcon ? (
        <Icon size={iconSizes[size]} className="shrink-0" />
      ) : (
        <span className={`w-2 h-2 rounded-full shrink-0 ${config.dot}`} />
      )}
      <span>{config.label}</span>
    </span>
  );
};

