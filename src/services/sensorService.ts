import {
  HealthAssessment,
  HealthStatus,
  HistoricalDataPoint,
  PlantSettings,
  SensorMetadata,
  SensorReadings,
  SensorThresholds,
  TimeFilter,
} from '../types/sensor';

// Default baseline data matching user specifications
export const HEALTHY_BASELINE: Omit<SensorReadings, 'timestamp'> = {
  mq135: 180,
  mq3: 90,
  bme680: 120,
  temperature: 27,
  humidity: 58,
  soilMoisture: 68,
  light: 850,
};

export const STRESS_BASELINE: Omit<SensorReadings, 'timestamp'> = {
  mq135: 360,
  mq3: 210,
  bme680: 290,
  temperature: 31,
  humidity: 42,
  soilMoisture: 28,
  light: 900,
};

export const CRITICAL_BASELINE: Omit<SensorReadings, 'timestamp'> = {
  mq135: 540,
  mq3: 385,
  bme680: 470,
  temperature: 35.5,
  humidity: 29,
  soilMoisture: 16,
  light: 1100,
};

export const DEFAULT_THRESHOLDS: SensorThresholds = {
  mq135Max: 300,
  mq3Max: 180,
  bme680Max: 250,
  tempMin: 18,
  tempMax: 30,
  humidityMin: 45,
  humidityMax: 75,
  soilMoistureMin: 40,
  soilMoistureMax: 85,
};

export const DEFAULT_SETTINGS: PlantSettings = {
  plantName: 'Roma Tomato #1',
  variety: 'Solanum lycopersicum (Roma VF)',
  location: 'Lab Station Alpha — Greenhouse Bench 3',
  growthStage: 'Vegetative',
  tempUnit: 'C',
  lightUnit: 'lux',
  simulationMode: true,
  simulationPreset: 'stress',
  esp32Connected: true,
  refreshInterval: 5,
  dashboardAlerts: true,
  emailAlerts: false,
  emailRecipient: 'student-researcher@iot-lab.edu',
  thresholds: DEFAULT_THRESHOLDS,
};

// Sensor descriptions & metadata
export const SENSOR_METADATA_LIST: SensorMetadata[] = [
  {
    id: 'mq135',
    name: 'MQ-135 Gas Sensor',
    shortLabel: 'Air Quality / VOCs',
    unit: 'ppm eq.',
    normalRange: '100 – 250 ppm',
    minNormal: 100,
    maxNormal: 250,
    isBroadResponse: true,
    explanation:
      'Broad-response metal-oxide sensor sensitive to ammonia (NH3), NOx, alcohol, benzene, and general volatile organic compounds. In plants, elevated levels often correlate with cellular breakdown, pest infestation, or anaerobic root conditions.',
    category: 'voc',
    icon: 'Wind',
  },
  {
    id: 'mq3',
    name: 'MQ-3 Alcohol & Volatiles Sensor',
    shortLabel: 'Ethanol / Fermentation',
    unit: 'ppm eq.',
    normalRange: '40 – 150 ppm',
    minNormal: 40,
    maxNormal: 150,
    isBroadResponse: true,
    explanation:
      'Broad-response sensor tuned primarily for alcohols and ethanol-related volatile emissions. Overwatered plants experiencing root hypoxia (lack of oxygen) produce anaerobic ethanol byproducts which can evaporate into the canopy.',
    category: 'voc',
    icon: 'Activity',
  },
  {
    id: 'bme680',
    name: 'BME680 Environmental VOC',
    shortLabel: 'Total VOC (TVOC)',
    unit: 'ppb',
    normalRange: '50 – 200 ppb',
    minNormal: 50,
    maxNormal: 200,
    isBroadResponse: false,
    explanation:
      'Precision MOX gas sensor providing calculated Total Volatile Organic Compounds (TVOC) and air quality index. Tomato foliage emits terpenes (alpha-pinene, caryophyllene) and green leaf volatiles when stressed or wounded.',
    category: 'voc',
    icon: 'Sparkles',
  },
  {
    id: 'temperature',
    name: 'Ambient Canopy Temperature',
    shortLabel: 'Temperature',
    unit: '°C',
    normalRange: '20 – 28 °C',
    minNormal: 20,
    maxNormal: 28,
    isBroadResponse: false,
    explanation:
      'Measures immediate microclimate ambient air temperature around the tomato foliage. Temperatures above 30°C cause stomatal closure, heat stress, and impaired photosynthetic enzyme function.',
    category: 'environmental',
    icon: 'Thermometer',
  },
  {
    id: 'humidity',
    name: 'Relative Canopy Humidity',
    shortLabel: 'Humidity',
    unit: '%',
    normalRange: '50 – 70 %',
    minNormal: 50,
    maxNormal: 70,
    isBroadResponse: false,
    explanation:
      'Measures moisture saturation in the air around the leaves. Low humidity (<40%) accelerates water transpirational loss, while sustained humidity (>80%) creates favorable conditions for fungal pathogens like Botrytis cinerea.',
    category: 'environmental',
    icon: 'Droplets',
  },
  {
    id: 'soilMoisture',
    name: 'Capacitive Soil Moisture',
    shortLabel: 'Soil Moisture',
    unit: '%',
    normalRange: '55 – 80 %',
    minNormal: 55,
    maxNormal: 80,
    isBroadResponse: false,
    explanation:
      'Measures volumetric water content in the root substrate. Under 35% indicates acute drought stress leading to wilting, whereas prolonged >90% leads to root rot and anoxic fermentative emissions.',
    category: 'environmental',
    icon: 'Sprout',
  },
  {
    id: 'light',
    name: 'Ambient Light Intensity',
    shortLabel: 'Light Intensity',
    unit: 'lux',
    normalRange: '600 – 1200 lux',
    minNormal: 600,
    maxNormal: 1200,
    isBroadResponse: false,
    explanation:
      'Illuminance incident on the plant canopy. Essential for driving photosynthesis; strong variations help correlate volatile emission pulses with diurnal light cycles.',
    category: 'environmental',
    icon: 'Sun',
  },
];

/**
 * Multi-sensor health evaluation algorithm
 * Strict guideline: Never use a single sensor to declare stress or critical status.
 */
export function calculateHealthStatus(
  readings: SensorReadings,
  thresholds: SensorThresholds = DEFAULT_THRESHOLDS
): HealthAssessment {
  const anomalies: string[] = [];
  let stressScore = 0; // accumulated risk points

  // Check Soil Moisture
  if (readings.soilMoisture < thresholds.soilMoistureMin) {
    anomalies.push(`Soil moisture is critically low (${readings.soilMoisture}% vs min ${thresholds.soilMoistureMin}%)`);
    stressScore += 30;
  } else if (readings.soilMoisture > thresholds.soilMoistureMax) {
    anomalies.push(`Soil moisture is excessive (${readings.soilMoisture}% vs max ${thresholds.soilMoistureMax}%)`);
    stressScore += 20;
  }

  // Check Temperature
  if (readings.temperature > thresholds.tempMax) {
    anomalies.push(`Canopy temperature elevated (${readings.temperature.toFixed(1)}°C vs max ${thresholds.tempMax}°C)`);
    stressScore += 25;
  } else if (readings.temperature < thresholds.tempMin) {
    anomalies.push(`Ambient temperature chilling (${readings.temperature.toFixed(1)}°C vs min ${thresholds.tempMin}°C)`);
    stressScore += 15;
  }

  // Check Humidity
  if (readings.humidity < thresholds.humidityMin) {
    anomalies.push(`Canopy humidity low (${readings.humidity}% vs min ${thresholds.humidityMin}%)`);
    stressScore += 15;
  } else if (readings.humidity > thresholds.humidityMax) {
    anomalies.push(`Canopy humidity saturated (${readings.humidity}% vs max ${thresholds.humidityMin}%)`);
    stressScore += 15;
  }

  // Check VOC sensors
  const vocAnomalies: string[] = [];
  if (readings.mq135 > thresholds.mq135Max) {
    vocAnomalies.push(`MQ-135 air quality gas reading elevated (${readings.mq135})`);
    stressScore += 25;
  }
  if (readings.mq3 > thresholds.mq3Max) {
    vocAnomalies.push(`MQ-3 alcohol/volatile reading elevated (${readings.mq3})`);
    stressScore += 25;
  }
  if (readings.bme680 > thresholds.bme680Max) {
    vocAnomalies.push(`Total VOC emissions elevated (${readings.bme680} ppb)`);
    stressScore += 25;
  }

  anomalies.push(...vocAnomalies);

  // Status mapping logic
  let status: HealthStatus = 'healthy';
  let title = 'Optimal Plant Condition';
  let summary = 'Sensor readings are aligned with healthy tomato baseline values. Environmental moisture and temperature are balanced.';
  let confidence = 94; // Prototype score

  if (stressScore >= 65 || anomalies.length >= 4) {
    status = 'critical';
    title = 'Severe Stress Pattern Detected';
    confidence = Math.min(96, Math.max(82, 70 + anomalies.length * 6));
    summary = `Multiple sensors indicate severe deviations. Extreme conditions detected (${anomalies.slice(0, 3).join(', ')}). Immediate intervention is recommended to prevent permanent tissue damage.`;
  } else if (stressScore >= 35 || anomalies.length >= 2 || (readings.soilMoisture < thresholds.soilMoistureMin && vocAnomalies.length > 0)) {
    status = 'stress';
    title = 'Possible Plant Stress Pattern';
    confidence = Math.min(88, Math.max(72, 60 + anomalies.length * 7));
    summary = 'The plant is showing a possible stress pattern. Soil moisture is low and VOC readings are increasing. Check watering and inspect the leaves.';
  } else {
    status = 'healthy';
    title = 'Healthy Baseline Observed';
    confidence = 92;
    summary = 'All sensor readings remain within normal physiological ranges. Volatile organic emissions are stable and soil hydration is sufficient.';
  }

  const recommendations: string[] = [
    'Check soil moisture at root level (avoid relying solely on surface dryness).',
    'Inspect leaves for early signs of pests, wilting, or fungal lesions.',
    'Avoid overwatering: ensure pot drainage holes are free from blockage.',
    'Compare readings with the healthy baseline to confirm sustained recovery.',
  ];

  if (readings.soilMoisture < 35) {
    recommendations.unshift('Water the plant immediately with room-temperature water.');
  } else if (readings.temperature > 30) {
    recommendations.unshift('Provide partial shade or improve canopy airflow to reduce thermal load.');
  }

  return {
    status,
    score: confidence,
    title,
    summary,
    contributingFactors: anomalies,
    recommendations,
  };
}

/**
 * Generate simulated single point readings
 */
export function generateSimulatedReading(
  preset: 'healthy' | 'stress' | 'critical' | 'custom' = 'stress',
  jitter: boolean = true
): SensorReadings {
  const base =
    preset === 'healthy'
      ? HEALTHY_BASELINE
      : preset === 'stress'
      ? STRESS_BASELINE
      : preset === 'critical'
      ? CRITICAL_BASELINE
      : STRESS_BASELINE;

  const randJitter = (range: number) => (jitter ? (Math.random() - 0.5) * range : 0);

  return {
    mq135: Math.round(Math.max(50, base.mq135 + randJitter(15))),
    mq3: Math.round(Math.max(20, base.mq3 + randJitter(10))),
    bme680: Math.round(Math.max(30, base.bme680 + randJitter(14))),
    temperature: parseFloat((base.temperature + randJitter(1.2)).toFixed(1)),
    humidity: Math.round(Math.max(10, Math.min(95, base.humidity + randJitter(4)))),
    soilMoisture: Math.round(Math.max(5, Math.min(100, base.soilMoisture + randJitter(3)))),
    light: Math.round(Math.max(100, base.light + randJitter(40))),
    timestamp: new Date().toISOString(),
  };
}

/**
 * Generate historical time-series data
 */
export function generateHistoricalData(
  filter: TimeFilter = '24h',
  currentPreset: 'healthy' | 'stress' | 'critical' | 'custom' = 'stress'
): HistoricalDataPoint[] {
  const points: HistoricalDataPoint[] = [];
  const now = new Date();

  let count = 24; // default 24 hours
  let stepMinutes = 60;

  if (filter === '7d') {
    count = 28; // 4 points per day over 7 days
    stepMinutes = 360; // 6 hours
  } else if (filter === '30d') {
    count = 30; // 1 point per day
    stepMinutes = 1440; // 24 hours
  }

  for (let i = count - 1; i >= 0; i--) {
    const pointTime = new Date(now.getTime() - i * stepMinutes * 60 * 1000);
    const hour = pointTime.getHours();

    // Diurnal variations: light peaks at midday, temp follows light
    const sunFactor = Math.max(0, Math.sin(((hour - 6) / 12) * Math.PI));
    const diurnalTemp = 22 + sunFactor * 7;
    const diurnalLight = Math.round(sunFactor * 950 + 50);
    const diurnalHumidity = Math.round(68 - sunFactor * 20);

    // Gradual progression towards currentPreset
    const progress = 1 - i / count; // 0 (past) -> 1 (now)

    let mq135Val = 175;
    let mq3Val = 85;
    let bmeVal = 110;
    let soilVal = 70;

    if (currentPreset === 'stress') {
      // Transition from healthy to stress over time
      mq135Val = Math.round(180 + progress * 175 + (Math.random() - 0.5) * 20);
      mq3Val = Math.round(90 + progress * 115 + (Math.random() - 0.5) * 15);
      bmeVal = Math.round(120 + progress * 165 + (Math.random() - 0.5) * 20);
      soilVal = Math.round(68 - progress * 38 + (Math.random() - 0.5) * 4);
    } else if (currentPreset === 'critical') {
      mq135Val = Math.round(200 + progress * 330 + (Math.random() - 0.5) * 25);
      mq3Val = Math.round(100 + progress * 280 + (Math.random() - 0.5) * 20);
      bmeVal = Math.round(140 + progress * 320 + (Math.random() - 0.5) * 30);
      soilVal = Math.round(65 - progress * 48 + (Math.random() - 0.5) * 5);
    } else {
      // Healthy baseline fluctuates mildly
      mq135Val = Math.round(175 + (Math.random() - 0.5) * 15);
      mq3Val = Math.round(85 + (Math.random() - 0.5) * 12);
      bmeVal = Math.round(115 + (Math.random() - 0.5) * 18);
      soilVal = Math.round(68 - (i % 8) * 1.5 + (Math.random() - 0.5) * 3);
    }

    const item: SensorReadings = {
      mq135: Math.max(80, mq135Val),
      mq3: Math.max(30, mq3Val),
      bme680: Math.max(50, bmeVal),
      temperature: parseFloat((diurnalTemp + (Math.random() - 0.5) * 1.2).toFixed(1)),
      humidity: Math.max(20, Math.min(95, Math.round(diurnalHumidity + (Math.random() - 0.5) * 6))),
      soilMoisture: Math.max(10, Math.min(95, soilVal)),
      light: diurnalLight,
      timestamp: pointTime.toISOString(),
    };

    const assessment = calculateHealthStatus(item);

    points.push({
      ...item,
      healthStatus: assessment.status,
    });
  }

  return points;
}

/* =========================================================================
 * REAL HARDWARE INTEGRATION HOOKS (ESP32 REST, MQTT, FIREBASE)
 * To connect a physical ESP32, replace or extend the functions below:
 * =========================================================================
 *
 * 1. REST API Integration Example:
 * -------------------------------------------------------------
 * export async function fetchEsp32Http(endpointUrl: string): Promise<SensorReadings> {
 *   const res = await fetch(endpointUrl, { headers: { 'Accept': 'application/json' } });
 *   if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
 *   const data = await res.json();
 *   return {
 *     mq135: data.mq135,
 *     mq3: data.mq3,
 *     bme680: data.bme680_voc,
 *     temperature: data.temperature,
 *     humidity: data.humidity,
 *     soilMoisture: data.soil_moisture,
 *     light: data.light_lux,
 *     timestamp: new Date().toISOString(),
 *   };
 * }
 *
 * 2. MQTT over WebSockets Integration Example:
 * -------------------------------------------------------------
 * // Using 'mqtt' package: import mqtt from 'mqtt';
 * // export function subscribeEsp32Mqtt(brokerUrl: string, topic: string, onData: (data: SensorReadings) => void) {
 * //   const client = mqtt.connect(brokerUrl);
 * //   client.on('connect', () => client.subscribe(topic));
 * //   client.on('message', (_t, payload) => {
 * //     const parsed = JSON.parse(payload.toString());
 * //     onData(parsed);
 * //   });
 * //   return () => client.end();
 * // }
 *
 * 3. Firebase Realtime / Firestore Integration Example:
 * -------------------------------------------------------------
 * // import { initializeApp } from 'firebase/app';
 * // import { getDatabase, ref, onValue } from 'firebase/database';
 * // export function subscribeFirebaseSensors(plantId: string, onData: (data: SensorReadings) => void) {
 * //   const db = getDatabase();
 * //   const plantRef = ref(db, `plants/${plantId}/latest`);
 * //   return onValue(plantRef, (snapshot) => onData(snapshot.val()));
 * // }
 * ========================================================================= */

