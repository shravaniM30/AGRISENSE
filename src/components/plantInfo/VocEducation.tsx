import React from 'react';
import {
  Droplet,
  CloudRain,
  Scissors,
  Bug,
  Biohazard,
  ThermometerSun,
  Sparkles,
} from 'lucide-react';

export const VocEducation: React.FC = () => {
  const stressFactors = [
    {
      title: 'Drought & Water Deficit',
      icon: Droplet,
      color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-800',
      description:
        'When soil moisture drops below root uptake capacity, stomata close to prevent desiccation. Cellular dehydration induces oxidative stress, releasing terpenes and stress signaling volatiles.',
      sensorsImpacted: 'Soil Moisture (<35%), BME680 TVOC (Elevated)',
    },
    {
      title: 'Overwatering & Root Hypoxia',
      icon: CloudRain,
      color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-800',
      description:
        'Waterlogged soil depletes rhizosphere oxygen. Roots switch to anaerobic fermentation, synthesizing ethanol and acetaldehyde, which volatilize through the vascular system into the canopy.',
      sensorsImpacted: 'Soil Moisture (>85%), MQ-3 (Elevated Ethanol response)',
    },
    {
      title: 'Mechanical Injury & Pruning',
      icon: Scissors,
      color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/60 border-rose-200 dark:border-rose-800',
      description:
        'Damaged cellular membranes trigger lipoxygenase enzymatic pathways within minutes, emitting sharp "Green Leaf Volatiles" (GLVs) such as (Z)-3-hexenal and hexyl acetate.',
      sensorsImpacted: 'BME680 TVOC (Sharp spike), MQ-135 (Moderate jump)',
    },
    {
      title: 'Insect Herbivory & Pest Attack',
      icon: Bug,
      color: 'text-purple-500 bg-purple-50 dark:purple-950/60 border-purple-200 dark:border-purple-800',
      description:
        'Caterpillar chewing or aphid saliva activates the jasmonic acid defensive pathway. The plant synthesizes volatile methyl jasmonate and monoterpenes to attract predatory insects.',
      sensorsImpacted: 'MQ-135 & BME680 (Sustained upward elevation)',
    },
    {
      title: 'Fungal & Bacterial Pathogens',
      icon: Biohazard,
      color: 'text-red-500 bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-800',
      description:
        'Pathogen necrosis releases microbial metabolites, ethylene bursts, and decaying plant tissue aromatics. High relative humidity accelerates pathogen spore germination.',
      sensorsImpacted: 'Humidity (>75%), MQ-135 (High), BME680 (Elevated)',
    },
    {
      title: 'Extreme Heat & Solar Irradiation',
      icon: ThermometerSun,
      color: 'text-orange-500 bg-orange-50 dark:bg-orange-950/60 border-orange-200 dark:border-orange-800',
      description:
        'Temperatures exceeding 30°C impair Rubisco activase and induce thermal evaporation of volatile terpene reserves stored in glandular trichomes on tomato foliage and stems.',
      sensorsImpacted: 'Temperature (>30°C), Light (>900 lux), BME680',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Introduction Card */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-3 rounded-2xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white">
              Understanding Tomato Plant VOC Emissions
            </h3>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
              The chemical language and physiological signals of <em>Solanum lycopersicum</em>
            </p>
          </div>
        </div>

        <div className="prose dark:prose-invert max-w-none text-sm md:text-base text-slate-600 dark:text-slate-300 space-y-4 leading-relaxed">
          <p>
            Plants are dynamic chemical factories. Tomato plants continuously synthesize and release{' '}
            <strong className="text-emerald-700 dark:text-emerald-400 font-semibold">
              Volatile Organic Compounds (VOCs)
            </strong>
            —low molecular weight carbon-based compounds that readily vaporize into the surrounding air.
            Under calm baseline conditions, tomato foliage emits low concentrations of aromatic monoterpenes
            (such as α-pinene, β-phellandrene, and 2-carene) from microscopic glandular trichomes.
          </p>
          <p>
            When subjected to environmental stressors—such as moisture depletion, extreme temperatures, physical
            injury, or pathogen invasion—the plant’s metabolic pathways activate rapid physiological responses.
            These defense cascades alter the composition and emission rate of its volatile signature.
          </p>
          <p className="bg-emerald-50 dark:bg-emerald-950/40 p-4 rounded-2xl border border-emerald-200 dark:border-emerald-800/80 font-medium text-emerald-900 dark:text-emerald-200">
            <strong>How Our IoT System Operates:</strong> Rather than attempting to isolate individual complex
            biomolecules (which requires expensive gas chromatography-mass spectrometry), this project
            combines multi-channel metal-oxide sensors (MQ-135, MQ-3, BME680) with environmental sensors
            (moisture, temperature, humidity) to detect correlated <strong>stress patterns</strong> in real time.
          </p>
        </div>
      </div>

      {/* Stress Triggers Grid */}
      <div>
        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
          <span>Primary Stress Conditions & Sensor Manifestations</span>
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {stressFactors.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`p-2.5 rounded-xl border ${item.color}`}>
                      <Icon size={20} />
                    </div>
                    <h5 className="font-bold text-sm text-slate-900 dark:text-white leading-snug">
                      {item.title}
                    </h5>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px]">
                  <span className="font-semibold text-slate-400 block mb-0.5">Sensor Signal:</span>
                  <span className="font-medium text-slate-700 dark:text-slate-200">
                    {item.sensorsImpacted}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
