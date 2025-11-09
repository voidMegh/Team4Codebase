import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Settings } from 'lucide-react';

const Header = ({ onViewChange }) => {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.documentElement.dir = lng === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lng;
  };

  return (
    <header className="banking-header">
      <div className="header-left">
        <div className="logo-section">
          <div className="logo-icon">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="6" fill="#1e40af"/>
              <path d="M16 8L8 13V24H12V18H20V24H24V13L16 8Z" fill="white"/>
            </svg>
          </div>
          <div className="logo-text">
            <h1>{t('app.header')}</h1>
          </div>
        </div>
      </div>
      
      <div className="header-right">
        <div className="language-selector">
          <Globe size={18} />
          <select 
            value={i18n.language} 
            onChange={(e) => changeLanguage(e.target.value)}
            className="language-dropdown"
          >
            <option value="en">English</option>
            <option value="ja">日本語</option>
            <option value="ar">العربية</option>
          </select>
        </div>
        
        <button className="icon-button" title="Settings" onClick={() => onViewChange && onViewChange('settings')}>
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
