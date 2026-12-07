import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';

interface TooltipProps {
  term: string;
  definition: string;
  children?: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({ term, definition, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <span
      className="relative inline-flex items-center gap-1 group cursor-help"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
      onClick={() => setIsOpen(!isOpen)}
    >
      {children || (
        <span className="border-b border-dashed border-slate-400 dark:border-slate-500 font-medium">
          {term}
        </span>
      )}
      <HelpCircle size={13} className="text-slate-400 dark:text-slate-500 hover:text-emerald-600 transition-colors" />

      {isOpen && (
        <span
          role="tooltip"
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 md:w-72 p-2.5 bg-slate-900 dark:bg-slate-800 text-slate-100 text-xs rounded-xl shadow-xl z-50 pointer-events-none animate-fadeIn border border-slate-700/60 leading-relaxed font-normal"
        >
          <span className="font-semibold text-emerald-400 block mb-1">{term}</span>
          {definition}
          <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-slate-800"></span>
        </span>
      )}
    </span>
  );
};

export const GLOSSARY: Record<string, string> = {
  VOC: 'Volatile Organic Compounds (VOCs) are organic chemicals that readily evaporate at room temperature. Plants emit specific VOC bouquets as defensive signals or during physiological stress.',
  'MQ-135': 'A broad-response metal-oxide gas sensor sensitive to NH3, NOx, alcohol, benzene, smoke, and CO2. Useful for detecting overall air quality shifts around foliage.',
  'MQ-3': 'A broad-response gas sensor with high sensitivity to alcohol/ethanol vapor. In plant science, elevated ethanol emissions frequently correlate with root hypoxia from overwatering or anaerobic decomposition.',
  BME680: 'A precision integrated sensor providing temperature, barometric pressure, relative humidity, and calculated Total VOC (TVOC) concentration based on gas resistance changes.',
  Baseline: 'The reference range of sensor readings measured during steady-state healthy physiological conditions under controlled light, moisture, and temperature.',
};

