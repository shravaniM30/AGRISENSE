import { HealthAssessment, HistoricalDataPoint, PlantSettings, SensorReadings } from '../types/sensor';

/**
 * Convert historical sensor data array into CSV string and trigger download
 */
export function exportToCsv(data: HistoricalDataPoint[], filename = 'tomato_sensor_history.csv'): void {
  if (!data || data.length === 0) return;

  const headers = [
    'Timestamp',
    'Health Status',
    'MQ-135 (ppm)',
    'MQ-3 (ppm)',
    'BME680 TVOC (ppb)',
    'Temperature (°C)',
    'Humidity (%)',
    'Soil Moisture (%)',
    'Light (lux)',
  ];

  const rows = data.map((d) => [
    `"${new Date(d.timestamp).toLocaleString()}"`,
    d.healthStatus.toUpperCase(),
    d.mq135,
    d.mq3,
    d.bme680,
    d.temperature,
    d.humidity,
    d.soilMoisture,
    d.light,
  ]);

  const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Generate a comprehensive text/markdown report and trigger download
 */
export function downloadHealthReport(
  readings: SensorReadings,
  assessment: HealthAssessment,
  settings: PlantSettings
): void {
  const timestamp = new Date().toLocaleString();
  const filename = `tomato_health_report_${new Date().toISOString().slice(0, 10)}.txt`;

  const reportText = `================================================================
TOMATO HEALTH MONITOR — DIAGNOSTIC & TELEMETRY REPORT
Project: Student IoT Plant Stress Monitoring System
================================================================
Generated: ${timestamp}
Plant Identifier: ${settings.plantName}
Variety: ${settings.variety}
Location: ${settings.location}
Growth Stage: ${settings.growthStage}
ESP32 Status: ${settings.esp32Connected ? 'ONLINE / SYNCHRONIZED' : 'OFFLINE / DISCONNECTED'}

----------------------------------------------------------------
1. OVERALL PLANT HEALTH ASSESSMENT
----------------------------------------------------------------
Status: ${assessment.status.toUpperCase()} (${assessment.title})
Experimental Prototype Score: ${assessment.score}% Confidence

Summary:
${assessment.summary}

Contributing Pattern Factors:
${assessment.contributingFactors.length > 0 ? assessment.contributingFactors.map((f) => ` • ${f}`).join('\n') : ' • All parameters within standard physiological thresholds.'}

Recommended Actions:
${assessment.recommendations.map((r, i) => ` ${i + 1}. ${r}`).join('\n')}

----------------------------------------------------------------
2. LATEST TELEMETRY READINGS
----------------------------------------------------------------
• MQ-135 Air Quality / Gas:    ${readings.mq135} ppm eq. (Ref: 100-250) [Broad-Response]
• MQ-3 Ethanol / Volatiles:     ${readings.mq3} ppm eq. (Ref: 40-150)   [Broad-Response]
• BME680 Total VOC:             ${readings.bme680} ppb (Ref: 50-200)
• Canopy Temperature:           ${readings.temperature} °C (Ref: 20-28 °C)
• Relative Humidity:            ${readings.humidity} % (Ref: 50-70 %)
• Substrate Soil Moisture:      ${readings.soilMoisture} % (Ref: 55-80 %)
• Ambient Light Intensity:      ${readings.light} lux (Ref: 600-1200 lux)

----------------------------------------------------------------
3. SCIENTIFIC & EDUCATIONAL DISCLAIMER
----------------------------------------------------------------
This prototype is developed for educational monitoring of plant stress patterns.
MQ-series semiconductor sensors are influenced by ambient temperature, humidity,
and non-specific gas compounds. The system identifies possible stress signatures
and does NOT constitute a definitive disease diagnosis or laboratory pathology test.

================================================================
Report end. Tomato Health Monitor IoT System.
================================================================
`;

  const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

