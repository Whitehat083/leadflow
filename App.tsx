import React, { useState, useCallback } from 'react';
import { Lead, View } from './types';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import Quiz from './components/Quiz';
import RoiCalculator from './components/RoiCalculator';
import AdminDashboard from './components/AdminDashboard';
import ContactPage from './components/ContactPage';
import { submitLead as mockSubmitLead } from './services/mockApiService';
import Toast from './components/common/Toast';
import { useLanguage } from './contexts/LanguageContext';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('home');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const { t } = useLanguage();

  const showToast = (message: string, type: 'success' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 5000);
  };

  const handleLeadSubmit = useCallback(async (lead: Omit<Lead, 'id' | 'source' | 'createdAt'>, source: string) => {
    try {
      const fullLeadData: Lead = {
        ...lead,
        id: Date.now().toString(),
        source,
        createdAt: new Date(),
      };
      
      const response = await mockSubmitLead(fullLeadData);
      
      if (response.success) {
        setLeads(prevLeads => [fullLeadData, ...prevLeads]);
        showToast(t('toast_leadSuccess'), 'success');
        return true;
      } else {
        throw new Error(response.message);
      }
    } catch (error) {
      console.error("Failed to submit lead:", error);
      const errorMessage = error instanceof Error ? error.message : t('toast_unknownError');
      showToast(`${t('toast_errorPrefix')}: ${errorMessage}`, 'error');
      return false;
    }
  }, [t]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <HomePage onLeadSubmit={handleLeadSubmit} setCurrentView={setCurrentView} />;
      case 'quiz':
        return <Quiz onLeadSubmit={handleLeadSubmit} />;
      case 'calculator':
        return <RoiCalculator onLeadSubmit={handleLeadSubmit} />;
      case 'admin':
        return <AdminDashboard leads={leads} />;
      case 'contact':
        return <ContactPage showToast={showToast} />;
      default:
        return <HomePage onLeadSubmit={handleLeadSubmit} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans bg-background">
        <Header setCurrentView={setCurrentView} />
        <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
            {renderView()}
        </main>
        <Footer />
        {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  );
};

export default App;