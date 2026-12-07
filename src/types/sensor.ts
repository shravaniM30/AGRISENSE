export type HealthStatus = 'healthy' | 'stress' | 'critical';

export interface SensorReadings {
  mq135: number;        // ppm / air quality index
  mq3: number;          // ppm / ethanol-alcohol index
  bme680: number;        // Total VOC (ppb)
  temperature: number;   // °C
  humidity: number;      // %
  soilMoisture: number;  // %
  light: number;         // lux
  timestamp: string;     // ISO string
}

export interface SensorThresholds {
  mq135Max: number;
  mq3Max: number;
  bme680Max: number;
  tempMin: number;
  tempMax: number;
  humidityMin: number;
  humidityMax: number;
  soilMoistureMin: number;
  soilMoistureMax: number;
}

export interface HealthAssessment {
  status: HealthStatus;
  score: number; // 0-100% confidence score (prototype correlation)
  title: string;
  summary: string;
  contributingFactors: string[];
  recommendations: string[];
}

export interface HistoricalDataPoint extends SensorReadings {
  healthStatus: HealthStatus;
}

export interface SensorMetadata {
  id: keyof Omit<SensorReadings, 'timestamp'>;
  name: string;
  shortLabel: string;
  unit: string;
  normalRange: string;
  minNormal: number;
  maxNormal: number;
  isBroadResponse: boolean;
  explanation: string;
  category: 'voc' | 'environmental';
  icon: string;
}

export interface PlantSettings {
  plantName: string;
  variety: string;
  location: string;
  growthStage: 'Seedling' | 'Vegetative' | 'Flowering' | 'Fruiting';
  tempUnit: 'C' | 'F';
  lightUnit: 'lux' | 'fc';
  simulationMode: boolean;
  simulationPreset: 'healthy' | 'stress' | 'critical' | 'custom';
  esp32Connected: boolean;
  refreshInterval: number; // in seconds
  dashboardAlerts: boolean;
  emailAlerts: boolean;
  emailRecipient?: string;
  thresholds: SensorThresholds;
}

export type TimeFilter = '24h' | '7d' | '30d';

