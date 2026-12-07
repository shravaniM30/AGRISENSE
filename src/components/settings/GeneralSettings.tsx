import React, { useState } from 'react';
import { usePlant } from '../../context/PlantContext';
import { Sprout, Check, Save } from 'lucide-react';

export const GeneralSettings: React.FC = () => {
  const { settings, updateSettings } = usePlant();

  const [plantName, setPlantName] = useState(settings.plantName);
  const [variety, setVariety] = useState(settings.variety);
  const [location, setLocation] = useState(settings.location);
  const [growthStage, setGrowthStage] = useState(settings.growthStage);
  const [tempUnit, setTempUnit] = useState(settings.tempUnit);
  const [lightUnit, setLightUnit] = useState(settings.lightUnit);
  const [savedAlert, setSavedAlert] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings({
      plantName,
      variety,
      location,
      growthStage,
      tempUnit,
      lightUnit,
    });
    setSavedAlert(true);
    setTimeout(() => setSavedAlert(false), 2500);
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="font-bold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            <Sprout size={20} className="text-emerald-500" />
            Plant Profile & Measurement Units
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Configure target specimen details and unit display preferences
          </p>
        </div>

        {savedAlert && (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 animate-fadeIn">
            <Check size={14} /> Saved to LocalStorage
          </span>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Plant Name */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Plant / Pot Identifier
            </label>
            <input
              type="text"
              value={plantName}
              onChange={(e) => setPlantName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="e.g. Roma Tomato #1"
              required
            />
          </div>

          {/* Plant Variety */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Cultivar / Variety
            </label>
            <input
              type="text"
              value={variety}
              onChange={(e) => setVariety(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="e.g. Solanum lycopersicum (Roma VF)"
            />
          </div>

          {/* Growth Stage */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Growth Stage
            </label>
            <select
              value={growthStage}
              onChange={(e) => setGrowthStage(e.target.value as any)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            >
              <option value="Seedling">Seedling (Cotyledon / Early leaves)</option>
              <option value="Vegetative">Vegetative (Rapid canopy growth)</option>
              <option value="Flowering">Flowering (Cluster anthesis)</option>
              <option value="Fruiting">Fruiting / Ripening</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Installation Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              placeholder="e.g. Greenhouse Bench 3, Lab Alpha"
            />
          </div>
        </div>

        {/* Measurement Units */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Measurement Units
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Temp Unit */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Temperature Scale
                </div>
                <div className="text-xs text-slate-400">Celsius (°C) or Fahrenheit (°F)</div>
              </div>
              <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setTempUnit('C')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    tempUnit === 'C'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  °C
                </button>
                <button
                  type="button"
                  onClick={() => setTempUnit('F')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    tempUnit === 'F'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  °F
                </button>
              </div>
            </div>

            {/* Light Unit */}
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
              <div>
                <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                  Illuminance Scale
                </div>
                <div className="text-xs text-slate-400">Lux or Foot-Candles (fc)</div>
              </div>
              <div className="flex items-center gap-1 bg-white dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setLightUnit('lux')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    lightUnit === 'lux'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  lux
                </button>
                <button
                  type="button"
                  onClick={() => setLightUnit('fc')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    lightUnit === 'fc'
                      ? 'bg-emerald-500 text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  fc
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white shadow-sm shadow-emerald-500/20 transition-all"
          >
            <Save size={16} />
            <span>Save Profile & Units</span>
          </button>
        </div>
      </form>
    </div>
  );
};
