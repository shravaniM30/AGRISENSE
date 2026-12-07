import React from 'react';
import { PlantProvider, usePlant } from './context/PlantContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { DashboardPage } from './pages/DashboardPage';
import { SensorDetailsPage } from './pages/SensorDetailsPage';
import { HistoryPage } from './pages/HistoryPage';
import { PlantInfoPage } from './pages/PlantInfoPage';
import { SettingsPage } from './pages/SettingsPage';
import { TomatoCropGuidePage } from './pages/TomatoCropGuidePage';
import { MLResearchPage } from './pages/MLResearchPage';

const MainContent: React.FC = () => {
  const { activeTab } = usePlant();

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      {activeTab === 'dashboard' && <DashboardPage />}
      {activeTab === 'sensors' && <SensorDetailsPage />}
      {activeTab === 'history' && <HistoryPage />}
      {activeTab === 'plant-info' && <PlantInfoPage />}
      {activeTab === 'crop-guide' && <TomatoCropGuidePage />}
      {activeTab === 'ml-research' && <MLResearchPage />}
      {activeTab === 'settings' && <SettingsPage />}
    </main>
  );
};

export const App: React.FC = () => {
  return (
    <PlantProvider>
      <div className="min-h-screen flex flex-col bg-stone-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200">
        <Header />
        <MainContent />
        <Footer />
      </div>
    </PlantProvider>
  );
};

export default App;

