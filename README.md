# 🍅 Tomato Health Monitor (Student IoT Project)

A modern, responsive web application and IoT telemetry dashboard designed to monitor tomato plant (*Solanum lycopersicum*) health using volatile organic compound (VOC) gas sensors and microclimate environmental telemetry.

> **Scientific & Educational Disclaimer:**  
> *This prototype is for educational monitoring. It does not replace expert plant inspection or laboratory disease testing.* Low-cost semiconductor gas sensors (MQ series) are cross-sensitive to temperature and humidity. The system detects **correlated physiological stress patterns** and does not claim to diagnose disease with certainty.

---

## 🌟 Key Features

1. **Dashboard**
   - **Hero Health Card:** Real-time health status with three distinct color states:
     - 🟢 **Healthy** (Aligned with baseline)
     - 🟡 **Possible Stress** (Elevated VOCs or low moisture)
     - 🔴 **Critical** (Multiple severe parameter anomalies)
   - **Experimental Prototype Score:** Confidence percentage derived from multi-sensor corroboration.
   - **Plain-Language Health Analysis:** Contextual synthesis (e.g. *"The plant is showing a possible stress pattern. Soil moisture is low and VOC readings are increasing. Check watering and inspect the leaves."*).
   - **Recommended Actions:** Targeted checklist (soil moisture, pest scouting, drainage inspection, baseline comparison).
   - **Sensor Metric Cards (7 Sensors):** MQ-135, MQ-3, BME680, Temperature, Humidity, Soil Moisture, Light.
   - **24-Hour VOC Line Chart:** Recharts visualizer tracking MQ-135, MQ-3, and BME680 Total VOCs.
   - **Soil Moisture & Temperature Dual Chart:** Correlating irrigation levels with ambient canopy heat.
   - **Quick Action Bar:** "Refresh Sensor Data" & "Download Report" buttons + instant demo preset switcher.

2. **Sensor Details Page**
   - In-depth cards for each of the 7 sensors with:
     - Current telemetry reading & unit
     - Normal reference range bar gauge
     - Relative trend indicator (+/- % versus healthy baseline)
     - Technical explanation of what the sensor measures and its botanical relevance
   - Clear labeling of **MQ-135** and **MQ-3** as broad-response metal-oxide sensors.
   - Prominent cross-sensitivity notice banner.

3. **History Page**
   - Interactive multi-parameter time-series chart with sensor filters (*All Sensors*, *VOCs Only*, *Environment Only*).
   - Time range selector: **Last 24 Hours**, **Last 7 Days**, **Last 30 Days**.
   - Comprehensive telemetry data table with timestamps, values, and health statuses.
   - **Export to CSV:** Instant download of historical datasets for research analysis in Excel/Python/R.

4. **Plant Information Page**
   - Scientific background on tomato volatile emissions:
     - Monoterpenes (α-pinene, β-phellandrene) from glandular trichomes
     - Green Leaf Volatiles (GLVs like *(Z)*-3-hexenal) from mechanical damage & herbivory
     - Anaerobic ethanol emissions from root hypoxia during overwatering
   - Stress trigger matrix (Drought, Overwatering, Injury, Insects, Disease, Heat).
   - Visual architecture diagram: `Tomato Plant → Gas/VOC Sensors → ESP32 → Website Dashboard`.
   - Agronomic guideline reference table (temperature, moisture, humidity, lux).

5. **Settings Page**
   - Plant profile editor (specimen identifier, cultivar, growth stage, location).
   - Unit switches: Celsius (°C) vs Fahrenheit (°F), Lux vs Foot-Candles (fc).
   - Customizable alert thresholds for all 6 core metrics.
   - Dashboard banner and email dispatch toggles.
   - Simulation engine controls with tick interval slider and ESP32 hardware disconnect simulator.
   - Automatic persistence in browser `localStorage`.

---

## 🛠️ Technology Stack

- **Frontend:** React 18 with TypeScript
- **Styling:** Tailwind CSS with custom natural agriculture color palette (`forest`, `leaf`, `earth`, `tomato`)
- **Visualizations:** Recharts (ResponsiveContainer, LineChart, AreaChart)
- **Icons:** Lucide React
- **Build Tool:** Vite
- **Storage:** Browser `localStorage` for offline calibration persistence

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone or navigate to the repository directory:
   ```bash
   cd /home/shravani/PlantHealthMonitoring
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local Vite development server:
   ```bash
   npm run dev
   ```
   Open your browser at `http://localhost:3000`.

4. Build for production:
   ```bash
   npm run build
   ```
   The production bundle will be generated in `dist/`.

---

## 📡 Connecting a Physical ESP32 Node

The project is structured with modular extension points in `src/services/sensorService.ts`.

### 1. Telemetry JSON Schema
Your ESP32 should publish a JSON payload formatted as follows:

```json
{
  "plant_id": "roma-01",
  "mq135": 182,
  "mq3": 94,
  "bme680_voc": 125,
  "temperature": 26.8,
  "humidity": 57.4,
  "soil_moisture": 67.2,
  "light_lux": 860,
  "timestamp": "2026-09-23T04:15:00Z"
}
```

### 2. Sample ESP32 Arduino C++ Code (HTTP POST)

```cpp
#include <WiFi.h>
#include <HTTPClient.h>
#include <ArduinoJson.h>

const char* ssid = "YOUR_WIFI_SSID";
const char* password = "YOUR_WIFI_PASSWORD";
const char* serverUrl = "http://your-server-ip:3000/api/telemetry";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi Connected!");
}

void loop() {
  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverUrl);
    http.addHeader("Content-Type", "application/json");

    // Read analog/I2C sensors (example pins)
    int mq135Val = analogRead(34);
    int mq3Val   = analogRead(35);
    int soilMoist = map(analogRead(32), 4095, 1500, 0, 100);

    StaticJsonDocument<256> doc;
    doc["mq135"] = mq135Val;
    doc["mq3"] = mq3Val;
    doc["bme680_voc"] = 120; // from BME680 I2C
    doc["temperature"] = 27.2;
    doc["humidity"] = 58.0;
    doc["soil_moisture"] = soilMoist;
    doc["light_lux"] = 850;

    String requestBody;
    serializeJson(doc, requestBody);

    int httpResponseCode = http.POST(requestBody);
    Serial.printf("Telemetry HTTP Response code: %d\n", httpResponseCode);
    http.end();
  }
  delay(5000); // 5-second interval
}
```

---

## 🔬 Multi-Sensor Health Logic Reference

| Parameter | Healthy Baseline | Stress Sample | Critical Threshold | Botanical Significance |
| :--- | :--- | :--- | :--- | :--- |
| **MQ-135 (Air Quality)** | 180 ppm eq. | 360 ppm eq. | &gt; 450 ppm eq. | General volatile organic emissions, leaf decay, pest damage |
| **MQ-3 (Ethanol/Alcohols)** | 90 ppm eq. | 210 ppm eq. | &gt; 350 ppm eq. | Root hypoxia and fermentative respiration from waterlogging |
| **BME680 (Total VOC)** | 120 ppb | 290 ppb | &gt; 400 ppb | Foliar terpene release (α-pinene) & green leaf volatiles |
| **Canopy Temperature** | 27.0 °C | 31.0 °C | &gt; 35.0 °C | Heat stress, stomatal closure, enzyme denaturation |
| **Relative Humidity** | 58 % | 42 % | &lt; 35 % or &gt; 80 % | Transpirational deficit (&lt;40%) or fungal blight (&gt;80%) |
| **Soil Moisture** | 68 % | 28 % | &lt; 20 % | Drought wilting (&lt;35%) or root anoxia (&gt;85%) |
| **Ambient Light** | 850 lux | 900 lux | Fluctuating | Drives photosynthetic diurnal volatile rhythms |

---

## 📄 License & Attribution
Designed for student educational research, IoT hackathons, and agricultural engineering demonstrations.


## ML Research page (added)

A dedicated **ML Research** navigation page presents the environment-aware VOC research workflow, M1–M6 feature configurations, reported five-seed ROC-AUC benchmark, unseen-weather evaluation approach, and robustness/sensitivity experiments.

Important interpretation notes are shown in the page: benchmark data is literature-informed synthetic data; the ML benchmark is not yet connected to live hardware readings; the hardware gas sensors do not directly measure the compound-level VOC channels used by the benchmark. The existing live dashboard remains a sensor-monitoring/prototype assessment view and should not be interpreted as running the research M6 model.

To run locally:

```bash
npm install
npm run dev
```
