import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, PieChart } from 'lucide-react';

const Analytics = () => {
  const [statistics, setStatistics] = useState(null);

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
    }
  };

  return (
    <div className="analytics">
      <h1 className="page-title">
        <BarChart3 size={28} />
        Analytics
      </h1>

      <div className="analytics-grid">
        <div className="analytics-card">
          <div className="card-header">
            <h3>Product Status Distribution</h3>
            <PieChart size={20} />
          </div>
          <div className="chart-placeholder">
            <div className="stat-row">
              <span>Active</span>
              <span className="stat-value">{statistics?.activeProducts || 0}</span>
            </div>
            <div className="stat-row">
              <span>Draft</span>
              <span className="stat-value">{statistics?.draftProducts || 0}</span>
            </div>
            <div className="stat-row">
              <span>Inactive</span>
              <span className="stat-value">{statistics?.inactiveProducts || 0}</span>
            </div>
            <div className="stat-row">
              <span>Suspended</span>
              <span className="stat-value">{statistics?.suspendedProducts || 0}</span>
            </div>
          </div>
        </div>

        <div className="analytics-card">
          <div className="card-header">
            <h3>Products by Currency</h3>
            <TrendingUp size={20} />
          </div>
          <div className="chart-placeholder">
            {statistics?.productsByCurrency && Object.entries(statistics.productsByCurrency).map(([currency, count]) => (
              <div key={currency} className="stat-row">
                <span>{currency}</span>
                <span className="stat-value">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .analytics { padding: 2rem; }
        .page-title { display: flex; align-items: center; gap: 0.75rem; font-size: 2rem; color: #1a237e; margin-bottom: 2rem; }
        .analytics-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 2rem; }
        .analytics-card { background: white; padding: 1.5rem; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
        .card-header h3 { margin: 0; color: #1a237e; font-size: 1.125rem; }
        .chart-placeholder { display: flex; flex-direction: column; gap: 1rem; }
        .stat-row { display: flex; justify-content: space-between; padding: 0.75rem; background: #f5f5f5; border-radius: 6px; }
        .stat-value { font-weight: bold; color: #1976d2; }
      `}</style>
    </div>
  );
};

export default Analytics;
