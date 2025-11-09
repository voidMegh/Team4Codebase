// BusinessRuleEditor.js

import React, { useState, useEffect } from 'react';

const API_BASE_URL = 'http://localhost:8080/api/products';

const BusinessRuleEditor = ({ productId, initialRules, onDataChange, onAlert }) => {
    // State for the list of available Rule Types (fetched from API)
    const [ruleTypes, setRuleTypes] = useState([]);

    // State for the 'Add New Rule' form
    const [newRule, setNewRule] = useState({
        ruleTypeId: '', // Initialize as empty string to force selection
        ruleValue: '{"parameter": 0.00}',
        effectiveFrom: new Date().toISOString().split('T')[0]
    });
    const [isAdding, setIsAdding] = useState(false);

    // States for Edit/Delete functionality
    const [editingRuleId, setEditingRuleId] = useState(null);
    const [editRuleData, setEditRuleData] = useState(null);
    const [isSaving, setIsSaving] = useState(null);

    // --- Fetch Rule Types on mount ---
    useEffect(() => {
        const fetchRuleTypes = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/rule-types`);
                if (!response.ok) throw new Error('Failed to fetch rule types.');
                const data = await response.json();
                setRuleTypes(data);
                // Set a default ruleTypeId if list is available
                if (data.length > 0) {
                    setNewRule(prev => ({ ...prev, ruleTypeId: data[0].id || '' }));
                }
            } catch (error) {
                console.error('Error fetching rule types:', error);
                onAlert('Failed to load rule types for dropdown.', 'danger');
            }
        };
        fetchRuleTypes();
    }, [onAlert]);

    // --- Handlers ---

    const handleNewRuleChange = (e) => {
        const { name, value } = e.target;
        const processedValue = name === 'ruleTypeId' ? Number(value) : value;
        setNewRule(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleEditChange = (e) => {
        const { name, value } = e.target;
        const processedValue = name === 'ruleTypeId' ? Number(value) : value;
        setEditRuleData(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleStartEdit = (rule) => {
        setEditingRuleId(rule.id);

            // ⭐️ FIX: Ensure editRuleData gets the primitive ID for the dropdown value.
            // The backend now returns 'ruleType' as an object, extract the ID from it.
            const primitiveRuleTypeId = (rule.ruleType && rule.ruleType.id)
                                        ? rule.ruleType.id
                                        : '';

            setEditRuleData({
                id: rule.id,
                // Set the primitive ID for the dropdown to work
                ruleTypeId: primitiveRuleTypeId,
                ruleValue: rule.ruleValue,
                // Ensure other fields (like effectiveFrom) are ready for date input
                effectiveFrom: String(rule.effectiveFrom).split('T')[0],
                effectiveTo: rule.effectiveTo ? String(rule.effectiveTo).split('T')[0] : null
            });
    };

    // --- CRUD Logic ---

    const handleAddRule = async () => {
        if (!newRule.ruleTypeId || !newRule.ruleValue) {
            onAlert("Rule Type and Value are required.", 'warning');
            return;
        }
        try {
            JSON.parse(newRule.ruleValue); // Validate JSON before sending
        } catch (e) {
            onAlert("Rule Value must be valid JSON.", 'danger');
            return;
        }

        setIsAdding(true);
        try {
            const response = await fetch(`${API_BASE_URL}/${productId}/rules`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newRule),
            });

            if (!response.ok) throw new Error('Failed to add business rule.');

            const addedRule = await response.json();
            onDataChange('businessRules', [...initialRules, addedRule]);
            setNewRule(prev => ({ ...prev, ruleValue: '{"parameter": 0.00}' })); // Reset form value
            onAlert("New Business Rule added successfully!", 'success');
        } catch (error) {
            onAlert(`Add Rule failed: ${error.message}`, 'danger');
        } finally {
            setIsAdding(false);
        }
    };

    const handleUpdateRule = async (ruleId) => {
        setIsSaving(ruleId);
        try {
            JSON.parse(editRuleData.ruleValue); // Validate JSON before update
        } catch (e) {
            onAlert("Rule Value must be valid JSON.", 'danger');
            setIsSaving(null);
            return;
        }

        // Create a clean request object with only the fields the backend expects
        const requestBody = {
            ruleTypeId: Number(editRuleData.ruleTypeId), // Ensure it's a number
            ruleValue: editRuleData.ruleValue,
            effectiveFrom: editRuleData.effectiveFrom,
            effectiveTo: editRuleData.effectiveTo || null
        };

        console.log('Sending request body:', requestBody); // Debug log

        try {
            const response = await fetch(`${API_BASE_URL}/rules/${ruleId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(requestBody),
            });

            if (!response.ok) throw new Error('Failed to update business rule.');

            const updatedRule = await response.json();
            const updatedList = initialRules.map(r => r.id === ruleId ? updatedRule : r);
            onDataChange('businessRules', updatedList);

            setEditingRuleId(null);
            setEditRuleData(null);
            onAlert(`Business Rule ID ${ruleId} updated successfully!`, 'success');

        } catch (error) {
            onAlert(`Update failed: ${error.message}`, 'danger');
        } finally {
            setIsSaving(null);
        }
    };

    const handleDeleteRule = async (ruleId) => {
        if (!window.confirm(`Delete Business Rule ID ${ruleId}?`)) return;

        setIsSaving(ruleId);
        try {
            const response = await fetch(`${API_BASE_URL}/rules/${ruleId}`, {
                method: 'DELETE',
            });

            if (!response.ok) throw new Error('Failed to delete business rule.');

            const updatedList = initialRules.filter(r => r.id !== ruleId);
            onDataChange('businessRules', updatedList);

            onAlert(`Business Rule ID ${ruleId} deleted successfully!`, 'success');

        } catch (error) {
            onAlert(`Delete failed: ${error.message}`, 'danger');
        } finally {
            setIsSaving(null);
        }
    };

    // --- Render Helpers ---

    const renderInput = (name, value, onChange, disabled, type = 'text', rows = 1) => {
        // Handle Date conversion for input[type=date]
        if (type === 'date') {
            const dateValue = value ? String(value).split('T')[0] : '';
            return <input type="date" className="form-control form-control-sm" name={name} value={dateValue} onChange={onChange} disabled={disabled}/>;
        }

        // Handle JSON textarea input
        if (name === 'ruleValue' && type === 'textarea') {
            return <textarea className="form-control form-control-sm" name={name} value={value} onChange={onChange} disabled={disabled} rows={rows}/>;
        }

        return <input type={type} className="form-control form-control-sm" name={name} value={value} onChange={onChange} disabled={disabled}/>;
    };

    const ruleColumns = [
        { header: 'ID', key: 'id' },
        { header: 'Rule Type', key: 'ruleType' },
        { header: 'Rule Value (JSON)', key: 'ruleValue' },
        { header: 'Effective From', key: 'effectiveFrom' },
    ];

    // --- Render Table ---

    const renderTable = () => (
        <div className="table-responsive">
            <table className="table table-sm table-striped small">
                <thead className="table-success">
                    <tr>
                        {ruleColumns.map(col => (<th key={col.key}>{col.header}</th>))}
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {initialRules.length === 0 ? (
                        <tr><td colSpan={ruleColumns.length + 1} className="text-center fst-italic">No rules defined.</td></tr>
                    ) : (
                        initialRules.map(row => {
                            const isEditing = editingRuleId === row.id;
                            const isRowSaving = isSaving === row.id;
                            const data = isEditing ? editRuleData : row;

                            // Safely extract Rule Type display info for non-edit mode
                            const originalRuleTypeDisplay = row.ruleType
                                ? (row.ruleType.code || row.ruleType.name || 'N/A')
                                : 'N/A';

                            return (
                                <tr key={row.id}>
                                    <td>{row.id}</td>

                                    {/* RULE TYPE ID CELL (Dropdown vs Display) */}
                                    <td>
                                                {isEditing ? (
                                                    // EDIT MODE: Show dropdown for rule type selection
                                                    <select 
                                                        className="form-select form-select-sm" 
                                                        name="ruleTypeId" 
                                                        value={data.ruleTypeId} 
                                                        onChange={handleEditChange} 
                                                        disabled={isRowSaving}
                                                    >
                                                        <option value="">Select Rule Type</option>
                                                        {ruleTypes.map(type => (
                                                            <option key={type.id} value={type.id}>
                                                                {type.code} - {type.name}
                                                            </option>
                                                        ))}
                                                    </select>
                                                ) : (
                                                    // DISPLAY MODE: Show the rule type name/code
                                                    originalRuleTypeDisplay
                                                )}
                                            </td>

                                    {/* RULE VALUE (JSON) */}
                                    <td>{isEditing ? renderInput('ruleValue', data.ruleValue, handleEditChange, isRowSaving, 'textarea', 3) : row.ruleValue}</td>

                                    {/* EFFECTIVE FROM (DATE FIX) */}
                                    <td>{isEditing ? renderInput('effectiveFrom', data.effectiveFrom, handleEditChange, isRowSaving, 'date') : row.effectiveFrom}</td>

                                    {/* ACTIONS */}
                                    <td>
                                        {isEditing ? (
                                            <>
                                                <button className="btn btn-sm btn-success me-2" onClick={() => handleUpdateRule(row.id)} disabled={isRowSaving}>
                                                    {isRowSaving ? 'Saving...' : 'Save'}
                                                </button>
                                                <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditingRuleId(null)} disabled={isRowSaving}>
                                                    Cancel
                                                </button>
                                            </>
                                        ) : (
                                            <>
                                                <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleStartEdit(row)} disabled={isSaving !== null}>
                                                    Edit
                                                </button>
                                                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteRule(row.id)} disabled={isSaving !== null}>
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


    // --- Main Component Render ---
    return (
        <div className="card card-body bg-light mb-3">
            <h5 className="card-title text-success">Business Rules</h5>

            {renderTable()}

            {/* --- Add New Rule Form --- */}
            <div className="mt-3 pt-3 border-top">
                <h6>Add New Rule</h6>
                <div className="row g-2 small">
                    <div className="col-md-3">
                        <label className="form-label">Rule Type</label>
                        <select
                            className="form-select form-select-sm"
                            name="ruleTypeId"
                            value={newRule.ruleTypeId}
                            onChange={handleNewRuleChange}
                            disabled={isAdding}
                        >
                            <option value="">Select Rule Type</option>
                            {ruleTypes.map(type => (
                                <option key={type.id} value={type.id}>
                                    {type.code} - {type.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="col-md-5">
                        <label className="form-label">Rule Value (JSON)</label>
                        <textarea className="form-control form-control-sm" rows="1" name="ruleValue" value={newRule.ruleValue} onChange={handleNewRuleChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Effective From</label>
                        <input type="date" className="form-control form-control-sm" name="effectiveFrom" value={newRule.effectiveFrom} onChange={handleNewRuleChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2 d-flex align-items-end">
                         <button className="btn btn-sm btn-success w-100" onClick={handleAddRule} disabled={isAdding || !newRule.ruleTypeId}>
                            {isAdding ? 'Add...' : 'Add Rule'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BusinessRuleEditor;