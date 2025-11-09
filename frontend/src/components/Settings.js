import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Settings as SettingsIcon, Save, Plus, Trash2 } from 'lucide-react';

const Settings = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('roles');
  const [roles, setRoles] = useState([]);
  const [communications, setCommunications] = useState([]);
  const [relationships, setRelationships] = useState([]);
  const [transactionTypes, setTransactionTypes] = useState([]);
  const [balanceTypes, setBalanceTypes] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'roles') {
        const res = await fetch('http://localhost:8080/api/roles');
        setRoles(await res.json());
      } else if (activeTab === 'communications') {
        const res = await fetch('http://localhost:8080/api/communications');
        setCommunications(await res.json());
      } else if (activeTab === 'relationships') {
        const res = await fetch('http://localhost:8080/api/relationships');
        setRelationships(await res.json());
      } else if (activeTab === 'transactions') {
        const res = await fetch('http://localhost:8080/api/transaction-types');
        setTransactionTypes(await res.json());
      } else if (activeTab === 'balances') {
        const res = await fetch('http://localhost:8080/api/balance-types');
        setBalanceTypes(await res.json());
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const deleteItem = async (id, type) => {
    if (!window.confirm('Are you sure you want to delete this item?')) return;
    
    try {
      await fetch(`http://localhost:8080/api/${type}/${id}`, { method: 'DELETE' });
      fetchData();
    } catch (error) {
      console.error('Error deleting item:', error);
    }
  };

  return (
    <div className="settings">
      <h1 className="page-title">
        <SettingsIcon size={28} />
        {t('settings.title')}
      </h1>

      <div className="settings-tabs">
        <button className={activeTab === 'roles' ? 'active' : ''} onClick={() => setActiveTab('roles')}>
          {t('settings.roles')}
        </button>
        <button className={activeTab === 'communications' ? 'active' : ''} onClick={() => setActiveTab('communications')}>
          {t('settings.communications')}
        </button>
        <button className={activeTab === 'relationships' ? 'active' : ''} onClick={() => setActiveTab('relationships')}>
          {t('settings.relationships')}
        </button>
        <button className={activeTab === 'transactions' ? 'active' : ''} onClick={() => setActiveTab('transactions')}>
          {t('settings.transactionTypes')}
        </button>
        <button className={activeTab === 'balances' ? 'active' : ''} onClick={() => setActiveTab('balances')}>
          {t('settings.balanceTypes')}
        </button>
      </div>

      <div className="settings-content">
        {activeTab === 'roles' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('settings.roleCode')}</th>
                <th>{t('settings.roleName')}</th>
                <th>{t('products.description')}</th>
                <th>{t('products.status')}</th>
                <th>{t('products.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {roles.map(role => (
                <tr key={role.id}>
                  <td>{role.roleCode}</td>
                  <td>{role.roleName}</td>
                  <td>{role.description}</td>
                  <td>{role.isActive ? t('common.active') : t('common.inactive')}</td>
                  <td>
                    <button onClick={() => deleteItem(role.id, 'roles')} className="btn-delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'communications' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('settings.templateCode')}</th>
                <th>{t('settings.templateName')}</th>
                <th>{t('settings.type')}</th>
                <th>{t('products.status')}</th>
                <th>{t('products.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {communications.map(comm => (
                <tr key={comm.id}>
                  <td>{comm.templateCode}</td>
                  <td>{comm.templateName}</td>
                  <td>{comm.communicationType}</td>
                  <td>{comm.isActive ? t('common.active') : t('common.inactive')}</td>
                  <td>
                    <button onClick={() => deleteItem(comm.id, 'communications')} className="btn-delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'relationships' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('settings.code')}</th>
                <th>{t('settings.name')}</th>
                <th>{t('settings.type')}</th>
                <th>{t('products.status')}</th>
                <th>{t('products.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {relationships.map(rel => (
                <tr key={rel.id}>
                  <td>{rel.relationshipCode}</td>
                  <td>{rel.relationshipName}</td>
                  <td>{rel.relationshipType}</td>
                  <td>{rel.isActive ? t('common.active') : t('common.inactive')}</td>
                  <td>
                    <button onClick={() => deleteItem(rel.id, 'relationships')} className="btn-delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'transactions' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('settings.code')}</th>
                <th>{t('settings.name')}</th>
                <th>{t('settings.category')}</th>
                <th>{t('products.status')}</th>
                <th>{t('products.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {transactionTypes.map(tt => (
                <tr key={tt.id}>
                  <td>{tt.transactionCode}</td>
                  <td>{tt.transactionName}</td>
                  <td>{tt.category}</td>
                  <td>{tt.isActive ? t('common.active') : t('common.inactive')}</td>
                  <td>
                    <button onClick={() => deleteItem(tt.id, 'transaction-types')} className="btn-delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {activeTab === 'balances' && (
          <table className="data-table">
            <thead>
              <tr>
                <th>{t('settings.code')}</th>
                <th>{t('settings.name')}</th>
                <th>{t('settings.category')}</th>
                <th>{t('products.status')}</th>
                <th>{t('products.actions')}</th>
              </tr>
            </thead>
            <tbody>
              {balanceTypes.map(bt => (
                <tr key={bt.id}>
                  <td>{bt.balanceCode}</td>
                  <td>{bt.balanceName}</td>
                  <td>{bt.balanceCategory}</td>
                  <td>{bt.isActive ? t('common.active') : t('common.inactive')}</td>
                  <td>
                    <button onClick={() => deleteItem(bt.id, 'balance-types')} className="btn-delete">
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <style jsx>{`
        .settings { padding: 2rem; }
        .page-title { display: flex; align-items: center; gap: 0.75rem; font-size: 2rem; color: #1a237e; margin-bottom: 2rem; }
        .settings-tabs { display: flex; gap: 0.5rem; margin-bottom: 2rem; border-bottom: 2px solid #e0e0e0; }
        .settings-tabs button { padding: 1rem 1.5rem; background: none; border: none; border-bottom: 3px solid transparent; cursor: pointer; color: #666; font-weight: 500; }
        .settings-tabs button:hover { color: #1976d2; }
        .settings-tabs button.active { color: #1976d2; border-bottom-color: #1976d2; }
        .settings-content { background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); overflow: hidden; }
        .data-table { width: 100%; border-collapse: collapse; }
        .data-table th { background: #f5f5f5; padding: 1rem; text-align: left; font-weight: 600; border-bottom: 2px solid #e0e0e0; }
        .data-table td { padding: 1rem; border-bottom: 1px solid #e0e0e0; }
        .data-table tbody tr:hover { background: #f9f9f9; }
        .btn-delete { padding: 0.5rem; background: #ffebee; color: #c62828; border: none; border-radius: 4px; cursor: pointer; }
        .btn-delete:hover { background: #ffcdd2; }
      `}</style>
    </div>
  );
};

export default Settings;
