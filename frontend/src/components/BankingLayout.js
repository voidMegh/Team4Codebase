import React from 'react';
import Header from './Header';
import Sidebar from './Sidebar';

const BankingLayout = ({ children, activeView, onViewChange }) => {
  return (
    <div className="banking-layout">
      <Header onViewChange={onViewChange} />
      <div className="banking-container">
        <Sidebar activeView={activeView} onViewChange={onViewChange} />
        <main className="banking-content">
          {children}
        </main>
      </div>
    </div>
  );
};

export default BankingLayout;
