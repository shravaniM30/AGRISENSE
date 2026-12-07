import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  HealthAssessment,
  HistoricalDataPoint,
  PlantSettings,
  SensorReadings,
  TimeFilter,
} from '../types/sensor';
import {
  DEFAULT_SETTINGS,
  calculateHealthStatus,
  generateHistoricalData,
  generateSimulatedReading,
} from '../services/sensorService';

interface PlantContextType {
  readings: SensorReadings;
  assessment: HealthAssessment;
  historicalData: HistoricalDataPoint[];
  historyFilter: TimeFilter;
  setHistoryFilter: (filter: TimeFilter) => void;
  settings: PlantSettings;
  updateSettings: (newSettings: Partial<PlantSettings>) => void;
  resetSettings: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isRefreshing: boolean;
  refreshData: () => void;
  lastUpdated: Date;
  darkMode: boolean;
  toggleDarkMode: () => void;
  setSimulationPreset: (preset: 'healthy' | 'stress' | 'critical' | 'custom') => void;
  toggleEsp32Connection: () => void;
}

const SETTINGS_STORAGE_KEY = 'tomato_monitor_settings_v1';
const DARK_MODE_KEY = 'tomato_monitor_dark_mode';

const PlantContext = createContext<PlantContextType | undefined>(undefined);

export const PlantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load settings from localStorage
  const [settings, setSettings] = useState<PlantSettings>(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_STORAGE_KEY);
      if (stored) {
        return { ...DEFAULT_SETTINGS, ...JSON.parse(stored) };
      }
    } catch (e) {
      console.error('Error loading settings from localStorage', e);
    }
    return DEFAULT_SETTINGS;
  });

  // Dark mode
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem(DARK_MODE_KEY);
      if (stored !== null) return stored === 'true';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem(DARK_MODE_KEY, String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode((prev) => !prev);

  // Active navigation tab
  const getInitialTab = () => {
    if (typeof window !== 'undefined' && window.location.pathname === '/tomato-crop-guide') {
      return 'crop-guide';
    }
    return 'dashboard';
  };
  const [activeTab, setActiveTabState] = useState<string>(getInitialTab);

  const setActiveTab = (tab: string) => {
    setActiveTabState(tab);
    if (typeof window !== 'undefined') {
      if (tab === 'crop-guide') {
        window.history.pushState(null, '', '/tomato-crop-guide');
      } else if (window.location.pathname === '/tomato-crop-guide') {
        window.history.pushState(null, '', '/');
      }
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      if (window.location.pathname === '/tomato-crop-guide') {
        setActiveTabState('crop-guide');
      } else {
        setActiveTabState('dashboard');
      }
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // History filter
  const [historyFilter, setHistoryFilter] = useState<TimeFilter>('24h');

  // Sensor state
  const [readings, setReadings] = useState<SensorReadings>(() =>
    generateSimulatedReading(settings.simulationPreset, false)
  );

  const [assessment, setAssessment] = useState<HealthAssessment>(() =>
    calculateHealthStatus(readings, settings.thresholds)
  );

  const [historicalData, setHistoricalData] = useState<HistoricalDataPoint[]>(() =>
    generateHistoricalData(historyFilter, settings.simulationPreset)
  );

  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  // Sync assessment when readings or thresholds change
  useEffect(() => {
    setAssessment(calculateHealthStatus(readings, settings.thresholds));
  }, [readings, settings.thresholds]);

  // Sync historical data when filter or simulation preset changes
  useEffect(() => {
    setHistoricalData(generateHistoricalData(historyFilter, settings.simulationPreset));
  }, [historyFilter, settings.simulationPreset]);

  // Persist settings
  const updateSettings = (newSettings: Partial<PlantSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(updated));
      } catch (err) {
        console.error('Failed to save settings to localStorage', err);
      }
      return updated;
    });
  };

  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(DEFAULT_SETTINGS));
    } catch (err) {
      console.error('Failed to reset settings', err);
    }
  };

  const setSimulationPreset = (preset: 'healthy' | 'stress' | 'critical' | 'custom') => {
    updateSettings({ simulationPreset: preset });
    const newReading = generateSimulatedReading(preset, true);
    setReadings(newReading);
    setLastUpdated(new Date());
  };

  const toggleEsp32Connection = () => {
    updateSettings({ esp32Connected: !settings.esp32Connected });
  };

  const refreshData = () => {
    if (!settings.esp32Connected) {
      // Disconnected state: do not pull fresh data, signal offline
      return;
    }

    setIsRefreshing(true);
    setTimeout(() => {
      if (settings.simulationMode) {
        const next = generateSimulatedReading(settings.simulationPreset, true);
        setReadings(next);
        setLastUpdated(new Date());
      } else {
        // Real ESP32 integration point:
        // fetchEsp32Http(endpoint).then(data => { setReadings(data); setLastUpdated(new Date()); });
      }
      setIsRefreshing(false);
    }, 600);
  };

  // Background auto-refresh simulation ticker
  useEffect(() => {
    if (!settings.simulationMode || !settings.esp32Connected || settings.refreshInterval <= 0) {
      return;
    }

    const interval = setInterval(() => {
      const next = generateSimulatedReading(settings.simulationPreset, true);
      setReadings(next);
      setLastUpdated(new Date());
    }, settings.refreshInterval * 1000);

    return () => clearInterval(interval);
  }, [settings.simulationMode, settings.esp32Connected, settings.refreshInterval, settings.simulationPreset]);

  return (
    <PlantContext.Provider
      value={{
        readings,
        assessment,
        historicalData,
        historyFilter,
        setHistoryFilter,
        settings,
        updateSettings,
        resetSettings,
        activeTab,
        setActiveTab,
        isRefreshing,
        refreshData,
        lastUpdated,
        darkMode,
        toggleDarkMode,
        setSimulationPreset,
        toggleEsp32Connection,
      }}
    >
      {children}
    </PlantContext.Provider>
  );
};

export const usePlant = () => {
  const context = useContext(PlantContext);
  if (!context) {
    throw new Error('usePlant must be used within a PlantProvider');
  }
  return context;
};

