import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { FileText, Download, Filter } from 'lucide-react';

const Reports = () => {
  const { t } = useTranslation();
  const [activeReport, setActiveReport] = useState('products');
  const [products, setProducts] = useState([]);
  const [interestRates, setInterestRates] = useState([]);
  const [filters, setFilters] = useState({
    status: '',
    currency: '',
    productCode: ''
  });

  useEffect(() => {
    if (activeReport === 'products') {
      fetchProductReport();
    } else if (activeReport === 'active') {
      fetchActiveProducts();
    } else if (activeReport === 'rates') {
      fetchInterestRates();
    }
  }, [activeReport, filters]);

  const fetchProductReport = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.currency) params.append('currency', filters.currency);
      if (filters.productCode) params.append('productCode', filters.productCode);
      
      const response = await fetch(`http://localhost:8080/api/reports/products?${params}`);
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching product report:', error);
    }
  };

  const fetchActiveProducts = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/reports/products/active');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching active products:', error);
    }
  };

  const fetchInterestRates = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/reports/interest-rates');
      const data = await response.json();
      setInterestRates(data.rates || []);
    } catch (error) {
      console.error('Error fetching interest rates:', error);
    }
  };

  const exportToCSV = () => {
    let csvContent = '';
    let data = [];

    if (activeReport === 'rates') {
      csvContent = 'Product Code,Product Name,Customer Type,Term From,Term To,Interest Rate\n';
      data = interestRates.map(rate => 
        `${rate.productCode},${rate.productName},${rate.customerType},${rate.termFromDays},${rate.termToDays},${rate.interestRate}`
      );
    } else {
      csvContent = 'Product Code,Product Name,Status\n';
      data = products.map(p => `${p.productCode},${p.productName},${p.status}`);
    }

    const blob = new Blob([csvContent + data.join('\n')], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeReport}_report.csv`;
    a.click();
  };

  return (
    <div className="reports">
      <div className="reports-header">
        <h1 className="page-title">{t('nav.reports')}</h1>
        <button className="btn-export" onClick={exportToCSV}>
          <Download size={18} />
          {t('reports.exportCsv')}
        </button>
      </div>

      <div className="report-tabs">
        <button 
          className={`tab ${activeReport === 'products' ? 'active' : ''}`}
          onClick={() => setActiveReport('products')}
        >
          <FileText size={18} />
          {t('reports.productList')}
        </button>
        <button 
          className={`tab ${activeReport === 'active' ? 'active' : ''}`}
          onClick={() => setActiveReport('active')}
        >
          <FileText size={18} />
          {t('dashboard.activeProducts')}
        </button>
        <button 
          className={`tab ${activeReport === 'rates' ? 'active' : ''}`}
          onClick={() => setActiveReport('rates')}
        >
          <FileText size={18} />
          {t('reports.interestRates')}
        </button>
      </div>

      {activeReport !== 'rates' && (
        <div className="filters">
          <div className="filter-group">
            <label>Status</label>
            <select value={filters.status} onChange={(e) => setFilters({...filters, status: e.target.value})}>
              <option value="">All</option>
              <option value="ACTIVE">Active</option>
              <option value="INACTIVE">Inactive</option>
              <option value="DRAFT">Draft</option>
              <option value="SUSPENDED">Suspended</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Currency</label>
            <input 
              type="text" 
              value={filters.currency}
              onChange={(e) => setFilters({...filters, currency: e.target.value})}
              placeholder="e.g., USD"
            />
          </div>
          <div className="filter-group">
            <label>Product Code</label>
            <input 
              type="text" 
              value={filters.productCode}
              onChange={(e) => setFilters({...filters, productCode: e.target.value})}
              placeholder="Search..."
            />
          </div>
        </div>
      )}

      <div className="report-content">
        {activeReport === 'rates' ? (
          <table className="report-table">
            <thead>
              <tr>
                <th>Product Code</th>
                <th>Product Name</th>
                <th>Customer Type</th>
                <th>Term From (Days)</th>
                <th>Term To (Days)</th>
                <th>Interest Rate (%)</th>
              </tr>
            </thead>
            <tbody>
              {interestRates.map((rate, idx) => (
                <tr key={idx}>
                  <td>{rate.productCode}</td>
                  <td>{rate.productName}</td>
                  <td>{rate.customerType}</td>
                  <td>{rate.termFromDays}</td>
                  <td>{rate.termToDays}</td>
                  <td>{rate.interestRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="report-table">
            <thead>
              <tr>
                <th>Product Code</th>
                <th>Product Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.productCode}</td>
                  <td>{product.productName}</td>
                  <td>
                    <span className={`status-badge ${product.status.toLowerCase()}`}>
                      {product.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style jsx>{`
        .reports {
          padding: 2rem;
        }
        .reports-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }
        .page-title {
          font-size: 2rem;
          color: #1a237e;
          margin: 0;
        }
        .btn-export {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: #1976d2;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
        }
        .btn-export:hover {
          background: #1565c0;
        }
        .report-tabs {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          border-bottom: 2px solid #e0e0e0;
        }
        .tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1rem 1.5rem;
          background: none;
          border: none;
          border-bottom: 3px solid transparent;
          cursor: pointer;
          color: #666;
          font-weight: 500;
          transition: all 0.2s;
        }
        .tab:hover {
          color: #1976d2;
        }
        .tab.active {
          color: #1976d2;
          border-bottom-color: #1976d2;
        }
        .filters {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .filter-group {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .filter-group label {
          font-weight: 500;
          color: #333;
          font-size: 0.875rem;
        }
        .filter-group input,
        .filter-group select {
          padding: 0.75rem;
          border: 1px solid #ddd;
          border-radius: 6px;
          font-size: 0.875rem;
        }
        .report-content {
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          overflow: hidden;
        }
        .report-table {
          width: 100%;
          border-collapse: collapse;
        }
        .report-table th {
          background: #f5f5f5;
          padding: 1rem;
          text-align: left;
          font-weight: 600;
          color: #333;
          border-bottom: 2px solid #e0e0e0;
        }
        .report-table td {
          padding: 1rem;
          border-bottom: 1px solid #e0e0e0;
        }
        .report-table tbody tr:hover {
          background: #f9f9f9;
        }
        .status-badge {
          padding: 0.25rem 0.75rem;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }
        .status-badge.active {
          background: #e8f5e9;
          color: #2e7d32;
        }
        .status-badge.inactive {
          background: #ffebee;
          color: #c62828;
        }
        .status-badge.draft {
          background: #fff3e0;
          color: #ef6c00;
        }
        .status-badge.suspended {
          background: #f3e5f5;
          color: #7b1fa2;
        }
      `}</style>
    </div>
  );
};

export default Reports;
