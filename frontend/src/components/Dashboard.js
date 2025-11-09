import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { TrendingUp, Package, DollarSign, Activity } from 'lucide-react';

const Dashboard = () => {
  const { t } = useTranslation();
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStatistics();
  }, []);

  const fetchStatistics = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/reports/products/statistics');
      const data = await response.json();
      setStatistics(data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">{t('dashboard.loading')}</div>;
  }

  return (
    <div className="dashboard">
      <h1 className="page-title">{t('nav.dashboard')}</h1>
      
      <div className="dashboard-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e3f2fd' }}>
            <Package size={24} color="#1976d2" />
          </div>
          <div className="stat-content">
            <h3>{t('dashboard.totalProducts')}</h3>
            <p className="stat-value">{statistics?.totalProducts || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#e8f5e9' }}>
            <TrendingUp size={24} color="#388e3c" />
          </div>
          <div className="stat-content">
            <h3>{t('dashboard.activeProducts')}</h3>
            <p className="stat-value">{statistics?.activeProducts || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fff3e0' }}>
            <Activity size={24} color="#f57c00" />
          </div>
          <div className="stat-content">
            <h3>{t('dashboard.draftProducts')}</h3>
            <p className="stat-value">{statistics?.draftProducts || 0}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#fce4ec' }}>
            <DollarSign size={24} color="#c2185b" />
          </div>
          <div className="stat-content">
            <h3>{t('dashboard.inactiveProducts')}</h3>
            <p className="stat-value">{statistics?.inactiveProducts || 0}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-section">
        <h2>{t('dashboard.productsByCurrency')}</h2>
        <div className="currency-list">
          {statistics?.productsByCurrency && Object.entries(statistics.productsByCurrency).map(([currency, count]) => (
            <div key={currency} className="currency-item">
              <span className="currency-code">{currency}</span>
              <span className="currency-count">{count} {t('dashboard.products')}</span>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .dashboard {
          padding: 2rem;
        }
        .page-title {
          font-size: 2rem;
          margin-bottom: 2rem;
          color: #1a237e;
        }
        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        .stat-card {
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .stat-content h3 {
          font-size: 0.875rem;
          color: #666;
          margin: 0 0 0.5rem 0;
        }
        .stat-value {
          font-size: 1.75rem;
          font-weight: bold;
          color: #1a237e;
          margin: 0;
        }
        .dashboard-section {
          background: white;
          padding: 1.5rem;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .dashboard-section h2 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: #1a237e;
        }
        .currency-list {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .currency-item {
          background: #f5f5f5;
          padding: 0.75rem 1.25rem;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }
        .currency-code {
          font-weight: bold;
          color: #1a237e;
          font-size: 1.125rem;
        }
        .currency-count {
          color: #666;
          font-size: 0.875rem;
        }
        .loading {
          padding: 2rem;
          text-align: center;
          color: #666;
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
