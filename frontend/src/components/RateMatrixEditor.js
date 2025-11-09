// RateMatrixEditor.js (Slightly updated for robust data handling)

import React, { useState } from 'react';

const API_BASE_URL = 'http://localhost:8080/api/products';

const RateMatrixEditor = ({ productId, initialRates, onDataChange, onAlert }) => {
    const [newRate, setNewRate] = useState({
        customerType: 'RETAIL',
        termFromDays: 1,
        termToDays: 365,
        interestRate: 0.0,
        effectiveFrom: new Date().toISOString().split('T')[0]
    });
    const [isAdding, setIsAdding] = useState(false);
    const [editingRateId, setEditingRateId] = useState(null);
    const [editRateData, setEditRateData] = useState(null);
    const [isSaving, setIsSaving] = useState(null);

    const handleNewRateChange = (e) => {
        const { name, value } = e.target;
        // Convert to Number for numeric fields before setting state
        const processedValue = (name.includes('Rate') || name.includes('Days')) ? Number(value) : value;
        setNewRate(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleAddRate = async () => {
        // Validation check (can be improved)
        if (!newRate.interestRate || !newRate.termFromDays || !newRate.effectiveFrom) {
            onAlert("Please fill all required fields for the new rate.", 'warning');
            return;
        }
        setIsAdding(true);
        try {
            const response = await fetch(`${API_BASE_URL}/${productId}/rates`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newRate),
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(errorBody || 'Failed to add rate.');
            }

            const addedRate = await response.json();
            onDataChange('rateMatrices', [...initialRates, addedRate]);
            setNewRate({ customerType: 'RETAIL', termFromDays: 1, termToDays: 365, interestRate: 0.0, effectiveFrom: new Date().toISOString().split('T')[0] });
            onAlert("New Rate Matrix added successfully!", 'success');
        } catch (error) {
            console.error('Add Rate failed:', error);
            onAlert(`Add Rate failed: ${error.message}`, 'danger');
        } finally {
            setIsAdding(false);
        }
    };

    const handleEditChange = (e) => {
            const { name, value } = e.target;
                let processedValue = value;

                // ⭐️ ENHANCED NUMERIC CHECK: Ensure all integer/float fields are converted to Number
                if (name === 'interestRate' || name === 'termFromDays' || name === 'termToDays') {
                    // Convert to Number. Using parseFloat ensures we handle decimals (like for interestRate).
                    // Using parseInt is also fine if your backend uses Integer.
                    processedValue = Number(value);

                    // Safety check: if conversion results in NaN, keep the string value or default to 0
                    if (isNaN(processedValue)) {
                        processedValue = value;
                    }
                }

                setEditRateData(prev => ({ ...prev, [name]: processedValue }));
        };

    const handleStartEdit = (rate) => {
            setEditingRateId(rate.id);
            setEditRateData({ ...rate }); // Clone data to edit state
    };

    const handleUpdateRate = async (rateId) => {
            setIsSaving(rateId);

                // ⭐️ STEP 1: Explicitly construct the DTO payload
                const payload = {
                    // Ensure numbers are pure numbers
                    termFromDays: Number(editRateData.termFromDays),
                    termToDays: Number(editRateData.termToDays),
                    interestRate: Number(editRateData.interestRate),

                    // Ensure string fields are strings
                    customerType: String(editRateData.customerType),

                    // ⭐️ FIX: Handle Date - The backend may reject a simple 'YYYY-MM-DD'.
                    // We ensure it's a valid string. If your DTO is LocalDate, this is fine.
                    // If it's LocalDateTime, use: editRateData.effectiveFrom + 'T00:00:00'
                    effectiveFrom: editRateData.effectiveFrom,

                    // Include effectiveTo if it's part of the DTO/request
                    // effectiveTo: editRateData.effectiveTo || null,
                };

                try {
                    const response = await fetch(`${API_BASE_URL}/rates/${rateId}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(payload), // Send the cleanly structured payload
                    });

                    if (!response.ok) {
                        // Log the problematic payload and throw the error
                        console.error("Payload rejected:", payload);
                        const errorBody = await response.text();
                        throw new Error(errorBody || 'Failed to update rate. Check server logs.');
                    }

                    const updatedRate = await response.json();

                    const updatedList = initialRates.map(r => r.id === rateId ? updatedRate : r);
                    onDataChange('rateMatrices', updatedList);

                    setEditingRateId(null);
                    setEditRateData(null);
                    onAlert(`Rate ID ${rateId} updated successfully!`, 'success');

                } catch (error) {
                    console.error('Update Rate failed:', error);
                    onAlert(`Update Rate failed: ${error.message}`, 'danger');
                } finally {
                    setIsSaving(null);
                }
    };

    const handleDeleteRate = async (rateId) => {
            if (!window.confirm(`Are you sure you want to delete Rate ID ${rateId}?`)) return;

            setIsSaving(rateId); // Use saving state to block UI
            try {
                const response = await fetch(`${API_BASE_URL}/rates/${rateId}`, {
                    method: 'DELETE',
                });

                if (!response.ok) {
                    const errorBody = await response.text();
                    throw new Error(errorBody || 'Failed to delete rate.');
                }

                // Remove the rate from the array in the parent state
                const updatedList = initialRates.filter(r => r.id !== rateId);
                onDataChange('rateMatrices', updatedList);

                onAlert(`Rate ID ${rateId} deleted successfully!`, 'success');

            } catch (error) {
                console.error('Delete Rate failed:', error);
                onAlert(`Delete Rate failed: ${error.message}`, 'danger');
            } finally {
                setIsSaving(null);
            }
        };





    const rateMatrixColumns = [
        { header: 'ID', key: 'id' },
        { header: 'Cust. Type', key: 'customerType' },
        { header: 'Term (Days) From', key: 'termFromDays' }, // Use termFromDays for the first cell
            { header: 'Term (Days) To', key: 'termToDays' },
        { header: 'Rate (%)', key: 'interestRate', formatter: (val) => `${Number(val).toFixed(2)}%` },
        { header: 'Effective From', key: 'effectiveFrom' },
    ];

    const renderTable = () => (
        <div className="table-responsive">
            <table className="table table-sm table-striped small">
                <thead className="table-success">
                    <tr>
                        {rateMatrixColumns.map(col => (<th key={col.key}>{col.header}</th>))}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {initialRates.length === 0 ? (
                                            <tr><td colSpan={rateMatrixColumns.length + 1} className="text-center fst-italic">No rates defined.</td></tr>
                                        ) : (
                                            initialRates.map(row => {
                                                const isEditing = editingRateId === row.id;
                                                const isRowSaving = isSaving === row.id;
                                                const data = isEditing ? editRateData : row;

                                                // Helper function to render a single input field
                                                const renderInput = (name, type = 'text', step = null) => (
                                                    <input
                                                        type={type}
                                                        className="form-control form-control-sm"
                                                        name={name}
                                                        value={data[name]}
                                                        onChange={handleEditChange}
                                                        disabled={isRowSaving}
                                                        step={step}
                                                    />
                                                );

                                                return (
                                                    <tr key={row.id}>
                                                        <td>{row.id}</td>

                                                        {/* Cust. Type (Dropdown for consistency) */}
                                                        <td>
                                                            {isEditing ? (
                                                                <select
                                                                    className="form-select form-select-sm"
                                                                    name="customerType"
                                                                    value={data.customerType}
                                                                    onChange={handleEditChange}
                                                                    disabled={isRowSaving}
                                                                >
                                                                    <option value="RETAIL">RETAIL</option>
                                                                    <option value="CORPORATE">CORPORATE</option>
                                                                    <option value="SENIOR">SENIOR</option>
                                                                </select>
                                                            ) : (
                                                                data.customerType
                                                            )}
                                                        </td>

                                                        {/* Term From Days */}
                                                        <td>{isEditing ? renderInput('termFromDays', 'number') : data.termFromDays}</td>

                                                        {/* Term To Days */}
                                                        <td>{isEditing ? renderInput('termToDays', 'number') : data.termToDays}</td>

                                                        {/* Interest Rate */}
                                                        <td>{isEditing ? renderInput('interestRate', 'number', '0.01') : `${Number(data.interestRate).toFixed(2)}%`}</td>

                                                        {/* Effective From */}
                                                        <td>{isEditing ? renderInput('effectiveFrom', 'date') : data.effectiveFrom}</td>

                                                        {/* ACTIONS */}
                                                        <td>
                                                            {isEditing ? (
                                                                <>
                                                                    <button className="btn btn-sm btn-success me-2" onClick={() => handleUpdateRate(row.id)} disabled={isRowSaving}>
                                                                        {isRowSaving ? 'Saving...' : 'Save'}
                                                                    </button>
                                                                    <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditingRateId(null)} disabled={isRowSaving}>
                                                                        Cancel
                                                                    </button>
                                                                </>
                                                            ) : (
                                                                <>
                                                                    <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleStartEdit(row)} disabled={isSaving !== null}>
                                                                        Edit
                                                                    </button>
                                                                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteRate(row.id)} disabled={isSaving !== null}>
                                                                        Del
                                                                    </button>
                                                                </>
                                                            )}
                                                        </td>
                                                    </tr>
                                                );
                                            })
                                        )}
                </tbody>
            </table>
        </div>
    );


    return (
        <div className="card card-body bg-light mb-3">
            <h5 className="card-title text-success">Rate Matrices (Interest Rates)</h5>

            {renderTable()}

            {/* --- Add New Rate Form --- */}
            <div className="mt-3 pt-3 border-top">
                <h6>Add New Rate</h6>
                <div className="row g-2 small">
                    <div className="col-md-2">
                        <label className="form-label">Cust. Type</label>
                        <select className="form-select form-select-sm" name="customerType" value={newRate.customerType} onChange={handleNewRateChange} disabled={isAdding}>
                            <option value="RETAIL">RETAIL</option><option value="CORPORATE">CORPORATE</option>
                        </select>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Term From (Days)</label>
                        <input type="number" className="form-control form-control-sm" name="termFromDays" value={newRate.termFromDays} onChange={handleNewRateChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Term To (Days)</label>
                        <input type="number" className="form-control form-control-sm" name="termToDays" value={newRate.termToDays} onChange={handleNewRateChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Rate (%)</label>
                        <input type="number" step="0.01" className="form-control form-control-sm" name="interestRate" value={newRate.interestRate} onChange={handleNewRateChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Effective From</label>
                        <input type="date" className="form-control form-control-sm" name="effectiveFrom" value={newRate.effectiveFrom} onChange={handleNewRateChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2 d-flex align-items-end">
                         <button className="btn btn-sm btn-success w-100" onClick={handleAddRate} disabled={isAdding}>
                            {isAdding ? 'Add...' : 'Add Rate'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RateMatrixEditor;