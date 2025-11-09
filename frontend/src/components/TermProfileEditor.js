// TermProfileEditor.js

import React, { useState } from 'react';
import { formatCurrencyAmount, getCurrencyInputStep } from '../utils/currencyUtils';

const API_BASE_URL = 'http://localhost:8080/api/products';

const TermProfileEditor = ({ productId, initialProfiles, onDataChange, onAlert, currency }) => {
    const [newProfile, setNewProfile] = useState({
        minTermDays: 30,
        maxTermDays: 365,
        minAmount: 1000.00,
        maxAmount: 1000000.00,
        compoundingFrequency: 'QUARTERLY'
    });
    const [isAdding, setIsAdding] = useState(false);
    const [editingProfileId, setEditingProfileId] = useState(null);
    const [editProfileData, setEditProfileData] = useState(null);
    const [isSaving, setIsSaving] = useState(null);

    const handleNewProfileChange = (e) => {
        const { name, value } = e.target;
        const processedValue = (name.includes('Days') || name.includes('Amount')) ? Number(value) : value;
        setNewProfile(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleEditChange = (e) => {
            const { name, value } = e.target;
            const processedValue = (name.includes('Days') || name.includes('Amount')) ? Number(value) : value;
            setEditProfileData(prev => ({ ...prev, [name]: processedValue }));
    };

    const handleStartEdit = (profile) => {
            setEditingProfileId(profile.id);
            setEditProfileData({ ...profile });
    };

    const handleAddProfile = async () => {
        if (!newProfile.minTermDays || !newProfile.minAmount) {
            onAlert("Please fill all required fields for the new term profile.", 'warning');
            return;
        }
        setIsAdding(true);
        try {
            const response = await fetch(`${API_BASE_URL}/${productId}/term-profiles`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newProfile),
            });

            if (!response.ok) {
                const errorBody = await response.text();
                throw new Error(errorBody || 'Failed to add term profile.');
            }

            const addedProfile = await response.json();

            onDataChange('termProfiles', [...initialProfiles, addedProfile]);
            setNewProfile({ // Reset form
                minTermDays: 30, maxTermDays: 365, minAmount: 1000.00,
                maxAmount: 1000000.00, compoundingFrequency: 'QUARTERLY'
            });
            onAlert("New Term Profile added successfully!", 'success');
        } catch (error) {
            console.error('Add Term Profile failed:', error);
            onAlert(`Add Term Profile failed: ${error.message}`, 'danger');
        } finally {
            setIsAdding(false);
        }
    };

    // ⭐ NEW: Handle Update (PUT /term-profiles)
    const handleUpdateProfile = async (profileId) => {
            setIsSaving(profileId);
            try {
                const response = await fetch(`${API_BASE_URL}/${productId}/term-profiles?profileId=${profileId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(editProfileData),
                });

                if (!response.ok) throw new Error('Failed to update term profile.');

                const updatedProfile = await response.json();
                const updatedList = initialProfiles.map(p => p.id === profileId ? updatedProfile : p);
                onDataChange('termProfiles', updatedList);

                setEditingProfileId(null);
                setEditProfileData(null);
                onAlert(`Term Profile ID ${profileId} updated successfully!`, 'success');

            } catch (error) {
                onAlert(`Update failed: ${error.message}`, 'danger');
            } finally {
                setIsSaving(null);
            }
    };

        // ⭐ NEW: Handle Delete (DELETE /term-profiles)
    const handleDeleteProfile = async (profileId) => {
            if (!window.confirm(`Delete Term Profile ID ${profileId}?`)) return;

            setIsSaving(profileId);
            try {
                const response = await fetch(`${API_BASE_URL}/${productId}/term-profiles?profileId=${profileId}`, {
                    method: 'DELETE',
                });

                if (!response.ok) throw new Error('Failed to delete term profile.');

                const updatedList = initialProfiles.filter(p => p.id !== profileId);
                onDataChange('termProfiles', updatedList);

                onAlert(`Term Profile ID ${profileId} deleted successfully!`, 'success');

            } catch (error) {
                onAlert(`Delete failed: ${error.message}`, 'danger');
            } finally {
                setIsSaving(null);
            }
    };

    const profileColumns = [
        { header: 'ID', key: 'id' },
        { header: 'Min Days', key: 'minTermDays' },
        { header: 'Max Days', key: 'maxTermDays' },
        { header: 'Min Amount', key: 'minAmount' },
        { header: 'Max Amount', key: 'maxAmount' },
        { header: 'Compounding', key: 'compoundingFrequency' },
    ];

    return (
        <div className="card card-body bg-light mb-3">
            <h5 className="card-title text-success">Term Profiles</h5>

            <div className="table-responsive">
                <table className="table table-sm table-striped small">
                    <thead className="table-success">
                        <tr>
                            {profileColumns.map(col => <th key={col.key}>{col.header}</th>)}
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                                            {initialProfiles.length === 0 ? (
                                                <tr><td colSpan={profileColumns.length + 1} className="text-center fst-italic">No profiles defined.</td></tr>
                                            ) : (
                                                initialProfiles.map(row => {
                                                    const isEditing = editingProfileId === row.id;
                                                    const isRowSaving = isSaving === row.id;
                                                    const data = isEditing ? editProfileData : row;

                                                    const renderInput = (name, type = 'number', step = '1') => (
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
                                                            <td>{isEditing ? renderInput('minTermDays') : data.minTermDays}</td>
                                                            <td>{isEditing ? renderInput('maxTermDays') : data.maxTermDays}</td>
                                                            <td>{isEditing ? renderInput('minAmount', 'number', getCurrencyInputStep(currency)) : `${currency} ${formatCurrencyAmount(data.minAmount, currency)}`}</td>
                                                            <td>{isEditing ? renderInput('maxAmount', 'number', getCurrencyInputStep(currency)) : `${currency} ${formatCurrencyAmount(data.maxAmount, currency)}`}</td>
                                                            <td>
                                                                {isEditing ? (
                                                                    <select className="form-select form-select-sm" name="compoundingFrequency" value={data.compoundingFrequency} onChange={handleEditChange} disabled={isRowSaving}>
                                                                        <option value="QUARTERLY">QUARTERLY</option>
                                                                        <option value="MONTHLY">MONTHLY</option>
                                                                        <option value="ANNUALLY">ANNUALLY</option>
                                                                    </select>
                                                                ) : (
                                                                    data.compoundingFrequency
                                                                )}
                                                            </td>

                                                            <td>
                                                                {isEditing ? (
                                                                    <>
                                                                        <button className="btn btn-sm btn-success me-2" onClick={() => handleUpdateProfile(row.id)} disabled={isRowSaving}>
                                                                            {isRowSaving ? 'Saving...' : 'Save'}
                                                                        </button>
                                                                        <button className="btn btn-sm btn-outline-secondary" onClick={() => setEditingProfileId(null)} disabled={isRowSaving}>
                                                                            Cancel
                                                                        </button>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <button className="btn btn-sm btn-outline-info me-2" onClick={() => handleStartEdit(row)} disabled={isSaving !== null}>
                                                                            Edit
                                                                        </button>
                                                                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDeleteProfile(row.id)} disabled={isSaving !== null}>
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

            <div className="mt-3 pt-3 border-top">
                <h6>Add New Profile</h6>
                <div className="row g-2 small">
                    <div className="col-md-2">
                        <label className="form-label">Min Days</label>
                        <input type="number" className="form-control form-control-sm" name="minTermDays" value={newProfile.minTermDays} onChange={handleNewProfileChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Max Days</label>
                        <input type="number" className="form-control form-control-sm" name="maxTermDays" value={newProfile.maxTermDays} onChange={handleNewProfileChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Min Amount</label>
                        <input type="number" step={getCurrencyInputStep(currency)} className="form-control form-control-sm" name="minAmount" value={newProfile.minAmount} onChange={handleNewProfileChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-2">
                        <label className="form-label">Max Amount</label>
                        <input type="number" step={getCurrencyInputStep(currency)} className="form-control form-control-sm" name="maxAmount" value={newProfile.maxAmount} onChange={handleNewProfileChange} disabled={isAdding}/>
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Compounding</label>
                        <select className="form-select form-select-sm" name="compoundingFrequency" value={newProfile.compoundingFrequency} onChange={handleNewProfileChange} disabled={isAdding}>
                            <option value="QUARTERLY">QUARTERLY</option>
                            <option value="MONTHLY">MONTHLY</option>
                            <option value="ANNUALLY">ANNUALLY</option>
                        </select>
                    </div>
                    <div className="col-md-1 d-flex align-items-end">
                         <button className="btn btn-sm btn-success w-100" onClick={handleAddProfile} disabled={isAdding}>
                            {isAdding ? 'Add...' : 'Add'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TermProfileEditor;