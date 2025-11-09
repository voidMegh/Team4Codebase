import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Search, 
  Plus, 
  Edit2, 
  Save, 
  X, 
  Trash2, 
  ArrowLeft,
  RefreshCw,
  Filter,
  Download
} from 'lucide-react';
import RateMatrixEditor from './RateMatrixEditor';
import TermProfileEditor from './TermProfileEditor';
import BusinessRuleEditor from './BusinessRuleEditor';
import ToastMessage from './ToastMessage';
import { formatCurrencyAmount } from '../utils/currencyUtils';

// !!! CHANGE THIS TO YOUR ACTUAL SPRING BOOT API URL !!!
const API_BASE_URL = 'http://localhost:8080/api/products';

// Helper component for displaying nested arrays (like Term Profiles)
const NestedTable = ({ title, data, columns }) => {
    if (!data || data.length === 0) {
        return (
            <div className="banking-card">
                <div className="banking-card-header">
                    <h3 className="banking-card-title">{title}</h3>
                </div>
                <div className="banking-card-body">
                    <p style={{color: 'var(--text-secondary)', fontStyle: 'italic'}}>No {title} defined.</p>
                </div>
            </div>
        );
    }
    return (
        <div className="banking-card">
            <div className="banking-card-header">
                <h3 className="banking-card-title">{title}</h3>
            </div>
            <div className="banking-card-body">
                <table className="banking-table">
                    <thead>
                        <tr>
                            {columns.map(col => (
                                <th key={col.key}>{col.header}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr key={row.id || index}>
                                {columns.map(col => (
                                    <td key={col.key}>
                                        {col.formatter ? col.formatter(row[col.key], row) : row[col.key]}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Main Component
const ProductAdmin = () => {
    const { t } = useTranslation();
    const [products, setProducts] = useState([]);
    const [selectedProductDetails, setSelectedProductDetails] = useState(null);
    const [view, setView] = useState('list'); // 'list' or 'details'
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [detailLoading, setDetailLoading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState(null);
    const [isSaving, setIsSaving] = useState(false);
    const [toast, setToast] = useState(null);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const showToast = (message, type = 'success') => {
        setToast({ message, type });
    };

    const fetchProducts = async () => {
        setLoading(true);
                setError(null);
                try {
                    const response = await fetch(API_BASE_URL);
                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }
                    const data = await response.json();
                    setProducts(data);
                } catch (e) {
                    console.error('Error fetching products list:', e);
                    setError('Failed to load products list. Check the API endpoint.');
                } finally {
                    setLoading(false);
                }
     };

    const fetchProductDetails = async (productId) => {
        setDetailLoading(true);
                setSelectedProductDetails(null);
                setError(null);
                setView('details'); // Switch view immediately

                try {
                    const response = await fetch(`${API_BASE_URL}/${productId}`);
                    if (!response.ok) {
                        throw new Error(`HTTP error! Status: ${response.status}`);
                    }
                    const data = await response.json();
                    setSelectedProductDetails(data);
                } catch (e) {
                    console.error(`Error fetching details for ${productId}:`, e);
                    setError(`Failed to load details for product ID ${productId}.`);
                    // Optionally switch back to list view on failure
                    setTimeout(() => setView('list'), 3000);
                } finally {
                    setDetailLoading(false);
                }

    };

    useEffect(() => {
        fetchProducts();
    }, []);

// ----------------------------------------------------------------------------------

    const renderListView = () => {
        if (loading) {
            return (
                <div className="banking-loading">
                    <div className="banking-spinner"></div>
                    <p>{t('products.loading')}</p>
                </div>
            );
        }

        if (error) {
            return <div className="banking-alert banking-alert-danger">{error}</div>;
        }

        const getStatusBadgeClass = (status) => {
                switch (status) {
                    case 'ACTIVE':
                        return 'banking-badge-success';
                    case 'DRAFT':
                        return 'banking-badge-info';
                    case 'INACTIVE':
                        return 'banking-badge-warning';
                    case 'CLOSED':
                        return 'banking-badge-danger';
                    default:
                        return 'banking-badge-info';
                }
        };

        const filteredProducts = products.filter(product =>
            product.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.productCode.toLowerCase().includes(searchTerm.toLowerCase())
        );

        return (
            <div className="banking-card">
                <div className="banking-card-header">
                    <h2 className="banking-card-title">
                        <Search size={24} />
                        {t('products.title')}
                    </h2>
                    <div className="flex gap-2">
                        <button className="btn-banking btn-banking-secondary btn-banking-sm" onClick={fetchProducts}>
                            <RefreshCw size={16} />
                            {t('common.refresh')}
                        </button>
                        <button className="btn-banking btn-banking-primary btn-banking-sm" onClick={() => setShowCreateModal(true)}>
                            <Plus size={16} />
                            {t('products.create')}
                        </button>
                    </div>
                </div>
                
                <div className="banking-card-body">
                    <div className="banking-search mb-3">
                        <Search className="banking-search-icon" size={20} />
                        <input
                            type="text"
                            className="banking-input"
                            placeholder={t('products.search')}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <table className="banking-table">
                        <thead>
                            <tr>
                               <th style={{ width: '8%' }}>{t('products.id')}</th>
                               <th style={{ width: '15%' }}>{t('products.code')}</th>
                               <th style={{ width: '45%' }}>{t('products.name')}</th>
                               <th style={{ width: '15%' }}>{t('products.status')}</th>
                               <th style={{ width: '17%' }}>{t('products.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredProducts.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center">{t('products.noProducts')}</td>
                                </tr>
                            ) : (
                                filteredProducts.map(product => (
                                    <tr
                                        key={product.id}
                                        onClick={() => fetchProductDetails(product.id)}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <td>{product.id}</td>
                                        <td>{product.productCode}</td>
                                        <td>{product.productName}</td>
                                        <td>
                                            <span className={`banking-badge ${getStatusBadgeClass(product.status)}`}>
                                                {product.status}
                                            </span>
                                        </td>
                                        <td>
                                            <button
                                                className="btn-banking btn-banking-secondary btn-banking-sm"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    fetchProductDetails(product.id);
                                                }}
                                            >
                                                {t('products.view')}
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );

    };

    // Initializes editData when the Edit button is clicked
    const handleEditClick = () => {
        // Clone the read-only data for editing
        setEditData(prevDetails => {
                const detailsToCopy = prevDetails || selectedProductDetails;

                return {
                    ...detailsToCopy,

                    // ✅ FIX: Deep-copy the nested businessRules array
                    // This ensures each rule object is a new instance, preventing rendering conflicts
                    businessRules: (detailsToCopy.businessRules || []).map(rule => ({ ...rule })),

                    // Repeat for other complex collections if they cause issues:
                    rateMatrices: (detailsToCopy.rateMatrices || []).map(rate => ({ ...rate })),
                    termProfiles: (detailsToCopy.termProfiles || []).map(profile => ({ ...profile })),
                };
            });
            setIsEditing(true);
    };

    // Handles changes to basic text inputs (Name, Code, Description, Currency)
    const handleBasicChange = (e) => {
        const { name, value } = e.target;
        setEditData(prev => ({ ...prev, [name]: value }));
    };

    // --- Save Handler (PUT /api/products/{id}) ---
    const handleSaveBasicInfo = async () => {
        setIsSaving(true);

        // Construct the ProductRequestDTO based on your endpoint requirements
        const requestBody = {
            productCode: editData.productCode,
            productName: editData.productName,
            description: editData.description,
            currency: editData.currency,
            status: editData.status
        };

        try {
            const response = await fetch(`${API_BASE_URL}/${editData.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || `Failed to update. Status: ${response.status}`);
            }

            const updatedProduct = await response.json();

            // Re-fetch full details to update the read-only view with server-confirmed data
            await fetchProductDetails(updatedProduct.id);

            // Exit Edit mode and show success
            setIsEditing(false);
            showToast("Product basic info updated successfully!", 'success');

        } catch (error) {
            console.error('Basic Info Update failed:', error);
            showToast(`Save failed: ${error.message}`, 'danger');
        } finally {
            setIsSaving(false);
        }
    };

    const handleBackToList = () => {
        // 1. Reset detail-specific states
        setIsEditing(false);
        setSelectedProductDetails(null);
        setEditData(null);

        // 2. Switch the view back to the list
        setView('list');

        // 3. ⭐️ CRUCIAL: Re-fetch the entire product list to reflect the update
        fetchProducts();
    };

    const handleStatusChange = async (e) => {
        const newStatus = e.target.value;
        const productId = selectedProductDetails.id;

        // ⭐️ CRUCIAL FIX: Optimistically update the UI state immediately.
        // This makes the dropdown's value change instantly in React's view.
        setSelectedProductDetails(prev => ({
            ...prev,
            status: newStatus
        }));

        // Prevent further clicks
        setIsSaving(true);

        try {
            const response = await fetch(`${API_BASE_URL}/${productId}/status?status=${newStatus}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
            });

            if (!response.ok) {
                // If API fails, you should ideally revert the status in the state.
                // For now, we rely on the final state update if successful.
                const errorText = await response.text();
                throw new Error(errorText || `Failed to change status. Status: ${response.status}`);
            }

            // Final UI confirmation (optional, since state is already set)
            const updatedProduct = await response.json();
            // Use the status from the server response to be authoritative:
            setSelectedProductDetails(prev => ({
                ...prev,
                status: updatedProduct.status
            }));
            showToast(`Status updated to ${newStatus} successfully!`, 'success');

        } catch (error) {
            console.error('Status PATCH failed:', error);
            showToast(`Status change failed: ${error.message}`, 'danger');

            // 🚨 IMPORTANT: If it fails, you must revert to the old status to be accurate.
            setSelectedProductDetails(selectedProductDetails);

        } finally {
            setIsSaving(false);
        }
    };

    const handleNestedDataChange = (key, newData) => {
        // key will be 'rateMatrices', 'termProfiles', or 'businessRules'

        // 1. Update the read-only view state (`selectedProductDetails`)
        // This immediately shows the change in the UI tables
        setSelectedProductDetails(prev => ({
            ...prev,
            [key]: newData
        }));

        // 2. If we're currently in edit mode, update the mutable edit state (`editData`) as well.
        // This prevents loss of newly added data if the user were to click Save Basic Info (though those are separate transactions).
        if (isEditing) {
            setEditData(prev => ({
                ...prev,
                [key]: newData
            }));
        }
    };

    const handleDeleteProduct = async () => {
        const productId = selectedProductDetails.id;

        // Close the confirmation modal immediately
        setShowDeleteConfirm(false);

        // Set saving state to disable all buttons
        setIsSaving(true);

        try {
            const response = await fetch(`${API_BASE_URL}/${productId}`, {
                method: 'DELETE',
                // Note: DELETE typically doesn't require a body or Content-Type
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || `Failed to delete product. Status: ${response.status}`);
            }

            // Success: Notify, reset the detail view, and refresh the list
            showToast(`Product ID ${productId} deleted successfully!`, 'success');

            // Reset view back to the product list
            handleBackToList(); // This function already calls fetchProducts()

        } catch (error) {
            console.error('Delete Product failed:', error);
            showToast(`Deletion failed: ${error.message}`, 'danger');
            // If deletion fails, keep the user on the detail page and enable buttons
            setIsSaving(false);
        }
    };

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newProductData, setNewProductData] = useState({
        productCode: '',
        productName: '',
        description: '',
        currency: 'INR' // Default currency
    });
    const [isCreating, setIsCreating] = useState(false); // To disable buttons during POST

    // Handler for the Create Modal form inputs
    const handleNewProductChange = (e) => {
        const { name, value } = e.target;
        setNewProductData(prev => ({ ...prev, [name]: value }));
    };

    // Handler for the API POST call
    const handleCreateProduct = async () => {
        if (!newProductData.productCode || !newProductData.productName || !newProductData.currency) {
            showToast(t('products.required'), 'warning');
            return;
        }

        setIsCreating(true);

        try {
            const response = await fetch(API_BASE_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProductData), // Uses ProductRequestDTO structure
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(errorBody || `Failed to create product. Status: ${response.status}`);
            }

            // Success: Close modal, reset form, and refresh the list
            setShowCreateModal(false);
            setNewProductData({ productCode: '', productName: '', description: '', currency: 'INR' });
            await fetchProducts(); // Re-fetch list
            showToast(t('products.createSuccess'), 'success');

        } catch (error) {
            console.error('Create Product failed:', error);
            showToast(`Creation failed: ${error.message}`, 'danger');
        } finally {
            setIsCreating(false);
        }
    };

// ----------------------------------------------------------------------------------

    const renderDetailView = () => {
        if (detailLoading) {
            return (
                <div className="text-center p-5">
                    <div className="spinner-border text-success" role="status"></div>
                    <p className="mt-2">Loading product details...</p>
                </div>
            );
        }

        const product = selectedProductDetails;
        if (!product) {
            return null;
        }

        // Use the appropriate data source: editData if editing, product if read-only
        const currentData = isEditing ? editData : product;

        // Configuration for the Rate Matrices table
        const rateMatrixColumns = [
            { header: 'Cust. Type', key: 'customerType' },
            {
                    header: 'Term (Days)',
                    key: 'termFromDays',
                    formatter: (val, row) => `${row.termFromDays} - ${row.termToDays}`
                },
            { header: 'Rate (%)', key: 'interestRate', formatter: (val) => `${val.toFixed(2)}%` },
            { header: 'Effective From', key: 'effectiveFrom' },
        ];

        // Configuration for the Term Profiles table
        const termProfileColumns = [
            { header: 'ID', key: 'id' },
            { header: 'Term (Days)', key: 'minTermDays', formatter: (val, row) => `${row.minTermDays} - ${row.maxTermDays}` },
            { header: 'Amount Range', key: 'minAmount', formatter: (val, row) => `${product.currency} ${formatCurrencyAmount(val, product.currency)} - ${formatCurrencyAmount(row.maxAmount, product.currency)}` },
            { header: 'Compounding', key: 'compoundingFrequency' },
        ];

        // Configuration for the Business Rules table
        const businessRuleColumns = [
            { header: 'ID', key: 'id' },
            {
                header: 'Rule Type',
                key: 'ruleType',
                // ✅ ROBUST FIX FOR ENUM/OBJECT: Checks if the value is an object
                // and tries to display a common property (name, value, or code).
                formatter: (val) => {
                    if (typeof val === 'object' && val !== null) {
                        // Try to find the string property that holds the display name/value of the Enum
                        return val.name || val.value || val.code || '[Object]';
                    }
                    // If it was serialized as a direct string (e.g., "MIN_BALANCE"), return it directly
                    return val;
                }
            },
            {
                header: 'Value JSON',
                key: 'ruleValue',
                formatter: (val) => {
                    try {
                        return JSON.stringify(JSON.parse(val), null, 2);
                    } catch (e) {
                        return val;
                    }
                }
            },
            { header: 'Effective From', key: 'effectiveFrom' },
            // ... other columns
        ];

        // Formatter for date/time display
        const formatDate = (dateString) => dateString ? new Date(dateString).toLocaleString() : 'N/A';


    return (
                <div className="banking-card">
                    <div className="banking-card-header">
                        <button
                            className="btn-banking btn-banking-secondary btn-banking-sm"
                            onClick={handleBackToList}
                            disabled={isSaving}
                        >
                            <ArrowLeft size={16} />
                            {t('products.backToList')}
                        </button>

                        <div className="flex gap-2">
                            <button
                                className="btn-banking btn-banking-danger btn-banking-sm"
                                onClick={() => setShowDeleteConfirm(true)}
                                disabled={isSaving || isEditing}
                            >
                                <Trash2 size={16} />
                                {t('products.delete')}
                            </button>

                            {!isEditing ? (
                                <button className="btn-banking btn-banking-primary btn-banking-sm" onClick={handleEditClick}>
                                    <Edit2 size={16} />
                                    {t('products.edit')}
                                </button>
                            ) : (
                                <>
                                    <button
                                        className="btn-banking btn-banking-secondary btn-banking-sm"
                                        onClick={() => setIsEditing(false)}
                                        disabled={isSaving}
                                    >
                                        <X size={16} />
                                        {t('products.cancel')}
                                    </button>
                                    <button
                                        className="btn-banking btn-banking-success btn-banking-sm"
                                        onClick={handleSaveBasicInfo}
                                        disabled={isSaving}
                                    >
                                        {isSaving ? (
                                            <>
                                                <div className="banking-spinner"></div>
                                                Saving...
                                            </>
                                        ) : (
                                            <>
                                                <Save size={16} />
                                                {t('products.save')}
                                            </>
                                        )}
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="banking-card-body">
                        <h2 className="banking-card-title mb-4">{product.productName} - {t('products.details')}</h2>

                    {/* --- 1. Basic Information Card --- */}
                    <div className="banking-card mb-4">
                        <div className="banking-card-header">
                            <h3 className="banking-card-title">General Information</h3>
                            {isEditing && <span className="banking-badge banking-badge-warning">EDIT MODE</span>}
                        </div>
                        <div className="banking-card-body">
                            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem'}}>
                                {/* Product Code */}
                                <div className="banking-form-group">
                                    <label className="banking-label">{t('products.code')}</label>
                                    <input
                                        type="text"
                                        className="banking-input"
                                        name="productCode"
                                        value={currentData.productCode || ''}
                                        onChange={handleBasicChange}
                                        disabled={!isEditing || isSaving}
                                    />
                                </div>
                                {/* Product Name */}
                                <div className="banking-form-group">
                                    <label className="banking-label">{t('products.name')}</label>
                                    <input
                                        type="text"
                                        className="banking-input"
                                        name="productName"
                                        value={currentData.productName || ''}
                                        onChange={handleBasicChange}
                                        disabled={!isEditing || isSaving}
                                    />
                                </div>
                                {/* Currency */}
                                <div className="banking-form-group">
                                    <label className="banking-label">{t('products.currency')} <span style={{color: 'var(--danger-red)'}}>*</span></label>
                                    <select
                                        className="banking-select"
                                        name="currency"
                                        value={currentData.currency || 'INR'}
                                        onChange={handleBasicChange}
                                        disabled={!isEditing || isSaving}
                                        required
                                    >
                                        <option value="INR">INR - Indian Rupee</option>
                                        <option value="JPY">JPY - Japanese Yen</option>
                                        <option value="KWD">KWD - Kuwaiti Dinar</option>
                                    </select>
                                </div>
                                {/* Status */}
                                <div className="banking-form-group">
                                    <label className="banking-label">{t('products.status')}</label>
                                    <select
                                        className="banking-select"
                                        name="status"
                                        value={currentData.status}
                                        onChange={handleBasicChange}
                                        disabled={!isEditing || isSaving}
                                    >
                                        <option value="DRAFT">DRAFT</option>
                                        <option value="ACTIVE">ACTIVE</option>
                                        <option value="INACTIVE">INACTIVE</option>
                                        <option value="SUSPENDED">SUSPENDED</option>
                                    </select>
                                </div>
                            </div>
                            {/* Description */}
                            <div className="banking-form-group">
                                <label className="banking-label">{t('products.description')}</label>
                                <textarea
                                    className="banking-textarea"
                                    name="description"
                                    value={currentData.description || ''}
                                    onChange={handleBasicChange}
                                    disabled={!isEditing || isSaving}
                                />
                            </div>
                            {/* Audit Info (Read-only) */}
                            <div style={{borderTop: '1px solid var(--border-color)', paddingTop: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem', color: 'var(--text-secondary)'}}>
                                <span>Created: {formatDate(product.createdAt)}</span>
                                <span>Last Updated: {formatDate(product.updatedAt)}</span>
                            </div>
                        </div>
                    </div>

                    {/* --- 2. Nested Data Sections --- */}

                    <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
                        <div>
                            {isEditing ? (
                                <RateMatrixEditor
                                    productId={product.id}
                                    initialRates={product.rateMatrices}
                                    onDataChange={handleNestedDataChange}
                                    onAlert={showToast}
                                />
                            ) : (
                                <NestedTable title={t('rateMatrix.title')} data={product.rateMatrices} columns={rateMatrixColumns}/>
                            )}
                        </div>

                        <div>
                            {isEditing ? (
                                <TermProfileEditor
                                    productId={product.id}
                                    initialProfiles={product.termProfiles}
                                    onDataChange={handleNestedDataChange}
                                    onAlert={showToast}
                                    currency={product.currency}
                                />
                            ) : (
                                <NestedTable title={t('termProfile.title')} data={product.termProfiles} columns={termProfileColumns}/>
                            )}
                        </div>

                        <div>
                            {isEditing ? (
                                <BusinessRuleEditor
                                    productId={product.id}
                                    initialRules={product.businessRules}
                                    onDataChange={handleNestedDataChange}
                                    onAlert={showToast}
                                />
                            ) : (
                                <NestedTable title={t('businessRules.title')} data={product.businessRules} columns={businessRuleColumns}/>
                            )}
                        </div>
                    </div>

                    {/* ... (End of Placeholder) ... */}
                    </div>
                </div>
            );
    };

// ----------------------------------------------------------------------------------

    return (
            <>
                {toast && (
                    <ToastMessage
                        message={toast.message}
                        type={toast.type}
                        onClose={() => setToast(null)}
                    />
                )}

                {/* Content Switch */}
                {view === 'list' ? renderListView() : renderDetailView()}

                {/* --- Create Product Modal --- */}
                {showCreateModal && (
                    <div className="banking-modal-overlay" onClick={() => !isCreating && setShowCreateModal(false)}>
                        <div className="banking-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="banking-modal-header">
                                <h3 className="banking-modal-title">{t('products.create')}</h3>
                                <button className="icon-button" onClick={() => setShowCreateModal(false)} disabled={isCreating}>
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="banking-modal-body">
                                <form>
                                    <div className="banking-form-group">
                                        <label className="banking-label">{t('products.code')} <span style={{color: 'var(--danger-red)'}}>*</span></label>
                                        <input type="text" className="banking-input" name="productCode" value={newProductData.productCode} onChange={handleNewProductChange} disabled={isCreating} required />
                                    </div>
                                    <div className="banking-form-group">
                                        <label className="banking-label">{t('products.name')} <span style={{color: 'var(--danger-red)'}}>*</span></label>
                                        <input type="text" className="banking-input" name="productName" value={newProductData.productName} onChange={handleNewProductChange} disabled={isCreating} required />
                                    </div>
                                    <div className="banking-form-group">
                                        <label className="banking-label">{t('products.currency')} <span style={{color: 'var(--danger-red)'}}>*</span></label>
                                        <select className="banking-select" name="currency" value={newProductData.currency} onChange={handleNewProductChange} disabled={isCreating} required>
                                            <option value="INR">INR</option>
                                            <option value="JPY">JPY</option>
                                            <option value="KWD">KWD</option>
                                        </select>
                                    </div>
                                    <div className="banking-form-group">
                                        <label className="banking-label">{t('products.description')}</label>
                                        <textarea className="banking-textarea" name="description" value={newProductData.description} onChange={handleNewProductChange} disabled={isCreating}></textarea>
                                    </div>
                                </form>
                            </div>
                            <div className="banking-modal-footer">
                                <button className="btn-banking btn-banking-secondary" onClick={() => setShowCreateModal(false)} disabled={isCreating}>
                                    {t('products.cancel')}
                                </button>
                                <button className="btn-banking btn-banking-success" onClick={handleCreateProduct} disabled={isCreating}>
                                    {isCreating ? (
                                        <>
                                            <div className="banking-spinner"></div>
                                            {t('common.submit')}...
                                        </>
                                    ) : (
                                        <>
                                            <Plus size={16} />
                                            {t('products.create')}
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
                {showDeleteConfirm && selectedProductDetails && (
                    <div className="banking-modal-overlay" onClick={() => setShowDeleteConfirm(false)}>
                        <div className="banking-modal" onClick={(e) => e.stopPropagation()}>
                            <div className="banking-modal-header" style={{borderBottom: '1px solid var(--danger-red)'}}>
                                <h3 className="banking-modal-title" style={{color: 'var(--danger-red)'}}>
                                    <Trash2 size={24} />
                                    {t('products.confirmDelete')}
                                </h3>
                                <button className="icon-button" onClick={() => setShowDeleteConfirm(false)}>
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="banking-modal-body">
                                <p style={{fontWeight: 600, marginBottom: '1rem'}}>
                                    {t('products.confirmDelete')}
                                </p>
                                <div className="banking-alert banking-alert-danger">
                                    <strong>{selectedProductDetails.productName}</strong> ({selectedProductDetails.productCode})
                                </div>
                                <p style={{fontSize: '0.875rem', color: 'var(--text-secondary)'}}>
                                    {t('products.cannotUndo')}
                                </p>
                            </div>
                            <div className="banking-modal-footer">
                                <button className="btn-banking btn-banking-secondary" onClick={() => setShowDeleteConfirm(false)}>
                                    {t('products.cancel')}
                                </button>
                                <button className="btn-banking btn-banking-danger" onClick={handleDeleteProduct}>
                                    <Trash2 size={16} />
                                    {t('products.delete')}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </>
        );
};

export default ProductAdmin;