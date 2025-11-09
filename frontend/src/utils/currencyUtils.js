// currencyUtils.js

/**
 * Get the number of decimal places for a given currency
 * @param {string} currency - Currency code (INR, JPY, KWD)
 * @returns {number} Number of decimal places
 */
export const getCurrencyDecimalPlaces = (currency) => {
    const decimalPlaces = {
        'JPY': 0,
        'INR': 2,
        'KWD': 3
    };
    return decimalPlaces[currency] || 2; // Default to 2 if currency not found
};

/**
 * Format an amount according to currency-specific decimal places
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (INR, JPY, KWD)
 * @returns {string} Formatted amount
 */
export const formatCurrencyAmount = (amount, currency) => {
    const decimalPlaces = getCurrencyDecimalPlaces(currency);
    return Number(amount).toFixed(decimalPlaces);
};

/**
 * Get the step value for input fields based on currency
 * @param {string} currency - Currency code (INR, JPY, KWD)
 * @returns {string} Step value for input
 */
export const getCurrencyInputStep = (currency) => {
    const decimalPlaces = getCurrencyDecimalPlaces(currency);
    if (decimalPlaces === 0) return '1';
    return `0.${'0'.repeat(decimalPlaces - 1)}1`;
};
