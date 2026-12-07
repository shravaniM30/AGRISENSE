import React from 'react';
import { usePlant } from '../context/PlantContext';
import {
  BookOpen,
  ArrowLeft,
  Printer,
  Sun,
  CloudRain,
  Sprout,
  AlertTriangle,
  Bug,
  ShieldAlert,
  Layers,
  Sparkles,
  Scissors,
  ClipboardCheck,
  Calendar,
  Flower2,
  Apple,
} from 'lucide-react';

export const TomatoCropGuidePage: React.FC = () => {
  const { setActiveTab } = usePlant();

  // Progress-style crop management timeline
  const timelineStages = [
    { title: 'Seed Selection', icon: Sprout, desc: 'Certified varieties' },
    { title: 'Nursery', icon: Sun, desc: '25–30 days care' },
    { title: 'Land Prep', icon: Layers, desc: 'Raised beds & manure' },
    { title: 'Transplanting', icon: Sprout, desc: 'Cooler evening hours' },
    { title: 'Vegetative', icon: Sparkles, desc: 'Staking & pruning' },
    { title: 'Flowering', icon: Flower2, desc: 'Consistent moisture' },
    { title: 'Fruit Dev', icon: Apple, desc: 'Balanced nutrition' },
    { title: 'Harvest', icon: ClipboardCheck, desc: 'Grade & gentle handling' },
  ];

  // Common pests and diseases data (8 cards)
  const pestAndDiseaseList = [
    {
      name: 'Aphids',
      category: 'Insect Pest',
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800',
      symptoms:
        'Tiny green, yellow, or black insects clustering beneath tender leaves and shoots; curling leaves, stunted growth, and sticky honeydew that fosters black sooty mold.',
      prevention:
        'Encourage beneficial predatory insects like ladybugs, spray with neem-based botanicals or water jets, inspect undersides of leaves weekly, and remove heavily infested shoots.',
    },
    {
      name: 'Whiteflies',
      category: 'Insect Pest & Virus Vector',
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800',
      symptoms:
        'Clouds of minute white winged insects fluttering when plants are disturbed; leaf yellowing, chlorosis, and transmission of Tomato Leaf Curl Virus (ToLCV).',
      prevention:
        'Install yellow sticky traps across the plot, maintain weed-free borders, use reflective silver mulches, and protect nursery seedlings with 40-mesh insect netting.',
    },
    {
      name: 'Tomato Fruit Borer',
      category: 'Insect Pest',
      badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-800',
      symptoms:
        'Caterpillars bore clean round entrance holes into green and ripening fruits; internal rotting, frass accumulation, and premature fruit drop.',
      prevention:
        'Plant African marigold as a trap crop around borders, monitor with pheromone traps, handpick early caterpillars and damaged fruits, and destroy infected fruit immediately.',
    },
    {
      name: 'Leaf Miner',
      category: 'Insect Pest',
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border-amber-200 dark:border-amber-800',
      symptoms:
        'Irregular, serpentine white or translucent winding tunnels inside leaf tissue caused by burrowing larvae, reducing photosynthetic capacity.',
      prevention:
        'Pinch and destroy mined leaves during early vegetative stages, use yellow sticky cards for adult flies, and avoid broad-spectrum sprays that kill parasitoid wasps.',
    },
    {
      name: 'Early Blight (Alternaria solani)',
      category: 'Fungal Disease',
      badgeColor: 'bg-orange-100 text-orange-800 dark:bg-orange-950 dark:text-orange-300 border-orange-200 dark:border-orange-800',
      symptoms:
        'Circular brown-to-black spots with distinct concentric rings ("target board" pattern) appearing first on older lower foliage, spreading upward with yellow halos.',
      prevention:
        'Practice 3-year crop rotation (avoiding solanaceous crops), prune bottom leaves touching the soil, water at the base with drip systems, and apply organic mulch.',
    },
    {
      name: 'Late Blight (Phytophthora infestans)',
      category: 'Oomycete / Water Mold',
      badgeColor: 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 border-rose-200 dark:border-rose-800',
      symptoms:
        'Rapidly expanding water-soaked dark lesions on leaves and stems; white fuzzy sporulation beneath leaves during humid cool weather; firm greasy brown rot on green fruit.',
      prevention:
        'Avoid overhead sprinkler irrigation, maintain generous plant spacing for fast canopy drying, select certified resistant varieties, and eliminate infected volunteer plants.',
    },
    {
      name: 'Bacterial Wilt (Ralstonia solanacearum)',
      category: 'Bacterial Disease',
      badgeColor: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border-red-200 dark:border-red-800',
      symptoms:
        'Sudden, irreversible wilting of the entire plant while foliage remains green; vascular browning visible when the lower stem is cut; white bacterial streaming in clear water.',
      prevention:
        'Plant on raised beds with strict drainage, use resistant rootstocks or cultivars, solarize soil before planting, sanitize farm tools, and do not cultivate waterlogged fields.',
    },
    {
      name: 'Powdery Mildew',
      category: 'Fungal Disease',
      badgeColor: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-950 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800',
      symptoms:
        'White or grayish powdery patches on upper and lower leaf surfaces, causing leaves to turn yellow, curl, dry out, and drop prematurely in warm, shaded conditions.',
      prevention:
        'Ensure open canopy architecture with adequate sunlight penetration, avoid excessive nitrogen fertilization, and maintain healthy airflow between crop rows.',
    },
  ];

  // Farmer checklist items (10 items)
  const checklistItems = [
    'Select a certified, high-yielding tomato variety suited to your local season and regional climate.',
    'Test or assess soil texture, fertility, and pH (aim for a balanced pH between 6.0 and 7.0).',
    'Prepare well-drained, raised planting beds mixed with well-decomposed farmyard manure or compost.',
    'Use only robust, disease-free seedlings with thick stems and deep green leaves; reject stunted plants.',
    'Maintain proper row and plant spacing to promote sunlight exposure and prevent canopy overcrowding.',
    'Install sturdy support stakes, trellises, or cages before plants begin rapid vegetative lodging.',
    'Irrigate consistently and deeply at the root zone, keeping foliage dry and avoiding standing water.',
    'Scout the field weekly for early signs of pests, aphids, fungal spots, and nutrient deficiencies.',
    'Maintain farm records documenting planting dates, irrigation cycles, fertilizer doses, and harvest yields.',
    'Contact a local agriculture officer, extension service, or university agronomist when serious symptoms emerge.',
  ];

  return (
    <div className="space-y-8 animate-fadeIn text-slate-800 dark:text-slate-100">
      {/* Top Header & Action Buttons */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-950 text-forest-800 dark:text-forest-300 border border-forest-200 dark:border-forest-800">
                <BookOpen size={20} />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-forest-700 dark:text-forest-400">
                Agronomic Field Reference
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Tomato Crop Guide
            </h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mt-1 font-medium">
              Basic information for farmers before growing and managing tomato crops
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-center">
            {/* Back to Dashboard Button */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs md:text-sm bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all active:scale-95 shadow-sm"
            >
              <ArrowLeft size={16} />
              <span>Back to Dashboard</span>
            </button>

            {/* Print Crop Guide Button */}
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs md:text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-500/20 transition-all active:scale-95"
            >
              <Printer size={16} />
              <span>Print Crop Guide</span>
            </button>
          </div>
        </div>
      </div>

      {/* Crop Management Lifecycle Timeline */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
        <div className="flex items-center gap-2 mb-4">
          <Calendar size={18} className="text-emerald-600" />
          <h3 className="font-bold text-base md:text-lg text-slate-900 dark:text-white">
            Crop Management Lifecycle Timeline
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Step-by-step seasonal stages from certified seed selection through to post-harvest sorting
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {timelineStages.map((stage, idx) => {
            const Icon = stage.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl bg-forest-50/60 dark:bg-slate-800/60 border border-forest-200/60 dark:border-slate-700/70 p-3.5 flex flex-col justify-between text-center hover:bg-forest-100/50 dark:hover:bg-slate-800 transition-colors"
              >
                <div>
                  <div className="w-8 h-8 mx-auto rounded-xl bg-forest-600 text-white flex items-center justify-center text-xs font-bold mb-2 shadow-sm gap-1">
                    <Icon size={14} />
                  </div>
                  <div className="font-bold text-xs text-slate-900 dark:text-white leading-snug">
                    {stage.title}
                  </div>
                </div>
                <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-2 font-medium">
                  {stage.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sections 1 & 2: Overview and Suitable Climate */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. Overview */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                <Sprout size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">1. Overview</h3>
            </div>
            <div className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
              <p>
                The tomato (scientific name: <strong className="text-slate-900 dark:text-white italic">Solanum lycopersicum</strong>)
                is one of the most widely cultivated warm-season vegetable crops in the world, belonging to the nightshade (Solanaceae) family.
              </p>
              <p>
                Tomato is a warm-season crop that thrives when given abundant direct sunlight, well-aerated fertile soil, consistent irrigation schedules, and timely pest and disease management.
              </p>
              <p>
                Field performance, flowering vigor, and total marketable fruit yield depend heavily on local seasonal weather, soil composition, chosen cultivar, and adoption of good agricultural practices (GAP).
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Botanical family: Solanaceae &bull; Annual crop under open-field conditions
          </div>
        </div>

        {/* 2. Suitable Climate */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                <Sun size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">2. Suitable Climate</h3>
            </div>
            <div className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
              <p>
                Tomato plants prefer warm, sunny conditions with daytime temperatures between 21°C and 28°C.
              </p>
              <p>
                Plants are highly sensitive to frost, which damages soft vegetative growth, and extreme heat above 32°C, which leads to flower drop, pollen sterility, and poor fruit set.
              </p>
              <p>
                Good direct sunlight (minimum 6–8 hours daily) is essential for rapid vegetative growth, sturdy stem development, and rich fruit coloration.
              </p>
              <p>
                Excessive atmospheric humidity combined with cloudiness substantially increases the risk of fungal blights and bacterial leaf spots.
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 bg-amber-50/60 dark:bg-amber-950/30 p-2.5 rounded-xl border border-amber-200/50 dark:border-amber-900/50 text-[11px] text-amber-900 dark:text-amber-200 font-semibold">
            Seasonal Note: Always select a variety specifically adapted to your regional monsoon, summer, or winter growing season.
          </div>
        </div>
      </div>

      {/* Sections 3 & 4: Soil Requirements and Seed & Variety Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 3. Soil Requirements */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-stone-100 dark:bg-stone-900 text-stone-700 dark:text-stone-300">
                <Layers size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">3. Soil Requirements</h3>
            </div>
            <div className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
              <p>
                Tomatoes grow best in well-drained, deep, fertile loam or sandy-loam soil rich in organic matter.
              </p>
              <p>
                The soil must have good drainage so it does not remain waterlogged; standing water causes root suffocation, anaerobic fermentation, and rapid damping-off.
              </p>
              <p>
                <strong>Recommended Soil pH:</strong> Approximately <strong>6.0 to 7.0</strong> (slightly acidic to neutral) is ideal for optimal nutrient availability.
              </p>
              <p>
                Incorporate liberal quantities of organic matter, well-decomposed farmyard manure, or quality compost during field preparation.
              </p>
              <p>
                Have soil tested before planting whenever possible to determine basal lime and fertilizer needs. Avoid planting tomatoes repeatedly in the same bed without a 2–3 year crop rotation with non-solanaceous crops.
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Target pH: 6.0 – 7.0 &bull; Good drainage is critical for root respiration
          </div>
        </div>

        {/* 4. Seed and Variety Selection */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-950 text-forest-700 dark:text-forest-300">
                <Sparkles size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">4. Seed and Variety Selection</h3>
            </div>
            <div className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
              <p>
                Always select certified, high-germination seeds or robust nursery seedlings sourced from accredited seed suppliers or government nurseries.
              </p>
              <p>
                Choose varieties carefully according to your specific planting season, local climate, expected market demand, fruit shape/firmness, and shelf life.
              </p>
              <p>
                Prioritize modern disease-resistant or tolerant cultivars (such as varieties resistant to Tomato Leaf Curl Virus, Bacterial Wilt, or Root-Knot Nematodes) where available.
              </p>
              <p>
                Carefully cull and discard weak, spindly, yellowing, or pathogen-damaged seedlings before transplanting into the main plot.
              </p>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Rule of thumb: Choose indeterminate types for staking/trellising and determinate types for compact bush cultivation.
          </div>
        </div>
      </div>

      {/* Sections 5 & 6: Land Preparation and Planting & Spacing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 5. Land Preparation */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-earth-100 dark:bg-stone-900 text-earth-800 dark:text-earth-300">
                <Layers size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">5. Land Preparation</h3>
            </div>
            <ul className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-2.5 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Remove weeds and debris:</strong> Clear all perennial weeds, stubble, and old crop residues to eliminate overwintering pathogen spores and insect eggs.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Plough and loosen:</strong> Deeply plough or spade to 20–25 cm depth, pulverizing clods to produce a fine, uniform soil tilth.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Mix organic manure:</strong> Blend 20–25 tonnes/hectare of well-decomposed farmyard manure or vermicompost into the topsoil.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Make raised beds:</strong> Construct raised beds (15–20 cm high) especially in heavy soils or rainy seasons to ensure rapid drainage.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Erect plant supports:</strong> Install bamboo stakes, wire trellises, or cages early so growing stems can be trained upright without root disturbance.
              </li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Raised beds protect root systems from water saturation during unexpected heavy downpours.
          </div>
        </div>

        {/* 6. Planting and Spacing */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-950 text-forest-700 dark:text-forest-300">
                <Scissors size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">6. Planting and Spacing</h3>
            </div>
            <div className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed">
              <p>
                <strong>Harden seedlings:</strong> Gradually reduce watering and expose seedlings to full ambient sunlight 5–7 days before transplanting to build stress tolerance.
              </p>
              <p>
                <strong>Cooler hour transplanting:</strong> Always transplant in the late afternoon or on overcast days to minimize transpirational shock and seedling wilt.
              </p>
              <p>
                <strong>Maintain proper spacing:</strong> Standard open-field spacing ranges from 60–90 cm between rows and 45–60 cm between plants, depending on determinate versus indeterminate growth habits.
              </p>
              <p>
                <strong>Avoid overcrowding:</strong> Dense planting restricts air movement, traps moisture, and drastically accelerates fungal blight epidemics.
              </p>
              <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200">
                Note: “Follow the seed packet or local agriculture department recommendation.”
              </div>
            </div>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Airflow is your first and most effective natural defense against foliage blights.
          </div>
        </div>
      </div>

      {/* 7. Water and Nutrient Management */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
        <div className="flex items-center gap-2.5 mb-4">
          <div className="p-2 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
            <CloudRain size={20} />
          </div>
          <h3 className="font-bold text-lg md:text-xl text-slate-900 dark:text-white">
            7. Water and Nutrient Management
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              Irrigation Practices
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Water regularly and deeply to encourage deep root penetration, but never allow standing water around the collar. Prefer drip or furrow irrigation at soil level instead of wetting foliage.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Mulching Benefits
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Applying clean straw mulch or plastic mulch conserves precious soil moisture, cools the root zone during hot afternoons, suppresses competitive weeds, and stops soil-borne disease splashing.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80">
            <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-2 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              Balanced Fertilization
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Apply fertilizers according to soil-test results. Avoid excessive nitrogen fertilizer, which stimulates leafy vegetative growth and delayed flowering. Keep moisture uniform during fruit set to prevent blossom end rot.
            </p>
          </div>
        </div>
      </div>

      {/* 8. Common Pests and Diseases (8 Cards) */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300">
              <Bug size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg md:text-xl text-slate-900 dark:text-white">
                8. Common Pests and Diseases
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Identification, symptoms, and basic non-chemical prevention strategies
              </p>
            </div>
          </div>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 self-start sm:self-auto">
            8 Major Field Threats
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {pestAndDiseaseList.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-5 shadow-soft hover:shadow-soft-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <h4 className="font-bold text-sm md:text-base text-slate-900 dark:text-white leading-tight">
                    {item.name}
                  </h4>
                </div>
                <span
                  className={`inline-block text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border mb-3 ${item.badgeColor}`}
                >
                  {item.category}
                </span>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-0.5">
                      General Symptoms:
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.symptoms}
                    </p>
                  </div>

                  <div>
                    <span className="font-semibold text-slate-700 dark:text-slate-300 block mb-0.5">
                      Basic Prevention:
                    </span>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                      {item.prevention}
                    </p>
                  </div>
                </div>
              </div>

              {/* Expert Consultation Warning on each card */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 bg-amber-50/50 dark:bg-amber-950/20 p-2.5 rounded-xl border border-amber-200/40 dark:border-amber-900/40 text-[10px] text-amber-900 dark:text-amber-200 leading-tight">
                <span className="font-bold flex items-center gap-1 mb-0.5">
                  <AlertTriangle size={11} className="text-amber-600 shrink-0" />
                  Pesticide Safety Warning:
                </span>
                Consult a local agricultural extension officer or certified agronomist before using any chemical pesticides. Always follow safety labels.
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Sections 9 & 10: Weed & Field Management and Harvesting */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 9. Weed and Field Management */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                <Scissors size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                9. Weed and Field Management
              </h3>
            </div>
            <ul className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-2.5 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Remove weeds regularly:</strong> Weeds compete vigorously for moisture, sunlight, and fertilizer, while harboring whiteflies and aphids.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Keep fields sanitary:</strong> Clear fallen fruits, dropped foliage, and field border weeds continuously.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Prune diseased material carefully:</strong> Remove severely blighted leaves or diseased plants using sanitized pruning shears.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Compost safety:</strong> Do not place virus- or wilt-infected plants into farm compost heaps unless using verified high-temperature compost systems.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Maintain good airflow:</strong> Prune lower sucker shoots ("suckers") up to the first flower cluster on indeterminate staked varieties.
              </li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Clean field sanitation reduces the need for expensive chemical interventions.
          </div>
        </div>

        {/* 10. Harvesting and Post-Harvest Handling */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-soft flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="p-2 rounded-xl bg-forest-100 dark:bg-forest-950 text-forest-700 dark:text-forest-300">
                <Apple size={20} />
              </div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">
                10. Harvesting and Post-Harvest Handling
              </h3>
            </div>
            <ul className="text-xs md:text-sm text-slate-600 dark:text-slate-300 space-y-2.5 leading-relaxed list-disc list-inside">
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Harvest stage by destination:</strong> Pick at mature green or breaker stage for distant transit; pick at pink-to-red stage for local markets and immediate consumption.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Handle fruits gently:</strong> Twist fruits gently from the calyx or snip with small shears; avoid dropping into crates to prevent internal bruising.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Sort and grade:</strong> Immediately separate cracked, sunscalded, or pest-damaged fruit from prime marketable produce.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Shaded, ventilated storage:</strong> Store harvested crates in a cool, clean, shaded, well-ventilated packing shed away from direct solar heat.
              </li>
              <li>
                <strong className="text-slate-800 dark:text-slate-200">Avoid unnecessary washing:</strong> Do not wash tomatoes before storage if surfaces cannot be dried thoroughly, as trapped water accelerates post-harvest fungal decay.
              </li>
            </ul>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-400">
            Proper grading and ventilated crate handling preserves market value and shelf life.
          </div>
        </div>
      </div>

      {/* 11. Farmer Checklist */}
      <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-soft">
        <div className="flex items-center gap-2.5 mb-2">
          <div className="p-2 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
            <ClipboardCheck size={22} />
          </div>
          <h3 className="font-bold text-lg md:text-xl text-slate-900 dark:text-white">
            11. Essential Farmer Checklist
          </h3>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
          Ten foundational steps every tomato grower should complete for successful crop stewardship
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {checklistItems.map((item, idx) => (
            <label
              key={idx}
              className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 hover:bg-forest-50/50 dark:hover:bg-slate-800 transition-colors cursor-pointer group"
            >
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer shrink-0"
              />
              <span className="text-xs md:text-sm text-slate-700 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white leading-relaxed">
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* 12. Disclaimer */}
      <div className="rounded-3xl bg-amber-50/80 dark:bg-amber-950/40 border-2 border-amber-300 dark:border-amber-700/60 p-6 shadow-soft">
        <div className="flex items-start gap-3.5">
          <div className="p-2.5 rounded-xl bg-amber-200/70 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5">
            <ShieldAlert size={22} />
          </div>
          <div>
            <h4 className="font-bold text-sm md:text-base text-amber-950 dark:text-amber-200 mb-1">
              General Agricultural Disclaimer
            </h4>
            <p className="text-xs md:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed font-medium">
              &ldquo;This guide provides general educational information. Recommendations may vary
              according to local climate, soil, variety, season, and government agriculture guidance.
              Farmers should consult the local agriculture department or a qualified agronomist for
              crop-specific advice.&rdquo;
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
