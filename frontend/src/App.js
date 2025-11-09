import React, { useState } from 'react';
import './App.css';
import './BankingStyles.css';
import './i18n';
import BankingLayout from './components/BankingLayout';
import ProductAdmin from './components/ProductAdmin';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import Reports from './components/Reports';
import Settings from './components/Settings';

function App() {
  const [activeView, setActiveView] = useState('dashboard');

  const renderView = () => {
    switch(activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'products':
        return <ProductAdmin />;
      case 'analytics':
        return <Analytics />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <BankingLayout activeView={activeView} onViewChange={setActiveView}>
      {renderView()}
    </BankingLayout>
  );
}

export default App;
