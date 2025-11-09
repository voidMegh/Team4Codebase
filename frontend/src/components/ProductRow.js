import React, { useState } from 'react';

const API_BASE_URL = 'http://localhost:8080/api/products';

const ProductRow = ({ product: initialProduct, onUpdateSuccess, onAlert }) => {
    // State to hold the current editable product data
    const [product, setProduct] = useState(initialProduct);
    // State to track changes and enable/disable the Save button
    const [isModified, setIsModified] = useState(false);
    // State to manage loading during the save operation
    const [isSaving, setIsSaving] = useState(false);

    // Handler for input/textarea changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        const newProduct = { ...product, [name]: value };
        setProduct(newProduct);

        // Check if the value has actually changed from the initial props
        const changed = initialProduct[name] !== value;

        // Check if ANY field is modified compared to the *initial* state
        const overallModified =
            newProduct.name !== initialProduct.name ||
            newProduct.description !== initialProduct.description;

        setIsModified(overallModified);
    };

    // Handler for the Save button
    const handleSave = async () => {
        if (!isModified) return;

        setIsSaving(true);

        try {
            const response = await fetch(`${API_BASE_URL}/${product.id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    // Include any necessary security headers (e.g., Auth token) here
                },
                body: JSON.stringify(product),
            });

            if (!response.ok) {
                const errorBody = await response.json();
                throw new Error(errorBody.message || `HTTP error! Status: ${response.status}`);
            }

            // On success:
            const updatedProduct = await response.json();

            // 1. Notify the parent (ProductAdmin) to update its list data
            onUpdateSuccess(updatedProduct);
            // 2. Reset the modified state for this row
            setIsModified(false);
            // 3. Show a success message
            onAlert(`Product ID ${product.id} updated successfully!`, 'success');

        } catch (error) {
            console.error('Update failed:', error);
            onAlert(`Update failed for ID ${product.id}. ${error.message}`, 'danger');
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <tr id={`product-row-${product.id}`}>
            <td className="align-middle"><strong>{product.id}</strong></td>

            <td className="align-middle">
                <input
                    type="text"
                    className="form-control form-control-sm"
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                    disabled={isSaving}
                />
            </td>

            <td className="align-middle">
                <textarea
                    className="form-control form-control-sm"
                    name="description"
                    rows="3"
                    value={product.description}
                    onChange={handleChange}
                    disabled={isSaving}
                ></textarea>
            </td>

            <td className="align-middle">
                <button
                    className={`btn btn-sm ${isModified ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={handleSave}
                    disabled={!isModified || isSaving}
                >
                    {isSaving ? (
                        <>
                            <span className="spinner-border spinner-border-sm me-1" role="status" aria-hidden="true"></span>
                            Saving...
                        </>
                    ) : (
                        'Save Changes'
                    )}
                </button>
            </td>
        </tr>
    );
};

export default ProductRow;