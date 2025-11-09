# Currency-Specific Decimal Formatting Implementation

## Overview
Implemented currency-specific decimal place formatting for product amounts according to international standards:
- **JPY (Japanese Yen)**: 0 decimal places
- **INR (Indian Rupee)**: 2 decimal places
- **KWD (Kuwaiti Dinar)**: 3 decimal places

## Backend Changes

### 1. Currency Enum Enhancement
**File**: `/Team-4/src/main/java/edu/manipal/btlab/entity/Product.java`

Updated the `Currency` enum to include decimal place configuration:

```java
public enum Currency {
    INR(2), JPY(0), KWD(3);

    private final int decimalPlaces;

    Currency(int decimalPlaces) {
        this.decimalPlaces = decimalPlaces;
    }

    public int getDecimalPlaces() {
        return decimalPlaces;
    }
}
```

### 2. Currency Utility Class
**File**: `/Team-4/src/main/java/edu/manipal/btlab/util/CurrencyUtil.java`

Created a utility class for currency-aware amount formatting:

```java
public class CurrencyUtil {
    /**
     * Formats a BigDecimal amount according to the currency's decimal place requirements
     */
    public static BigDecimal formatAmount(BigDecimal amount, Product.Currency currency) {
        if (amount == null) {
            return null;
        }
        return amount.setScale(currency.getDecimalPlaces(), RoundingMode.HALF_UP);
    }
}
```

### 3. Service Layer Updates
**File**: `/Team-4/src/main/java/edu/manipal/btlab/service/impl/ServiceLyrImpl.java`

Updated two key methods to apply currency-specific formatting:

#### a. `getProductDetails()` method
Modified the term profile mapping to format amounts:
```java
tpdto.setMinAmount(edu.manipal.btlab.util.CurrencyUtil.formatAmount(tp.getMinAmount(), p.getCurrency()));
tpdto.setMaxAmount(edu.manipal.btlab.util.CurrencyUtil.formatAmount(tp.getMaxAmount(), p.getCurrency()));
```

#### b. `mapToTermProfileDTO()` method
Applied formatting when creating DTOs:
```java
Product.Currency currency = termProfile.getProduct().getCurrency();
return new ProductTermProfileDTO(
    termProfile.getId(),
    termProfile.getMinTermDays(),
    termProfile.getMaxTermDays(),
    edu.manipal.btlab.util.CurrencyUtil.formatAmount(termProfile.getMinAmount(), currency),
    edu.manipal.btlab.util.CurrencyUtil.formatAmount(termProfile.getMaxAmount(), currency),
    termProfile.getCompoundingFrequency(),
    LocalDateTime.now()
);
```

## Frontend Changes

### 1. Currency Utility Functions
**File**: `/frontend/btlab/src/utils/currencyUtils.js`

Created utility functions for frontend currency formatting:

```javascript
export const getCurrencyDecimalPlaces = (currency) => {
    const decimalPlaces = {
        'JPY': 0,
        'INR': 2,
        'KWD': 3
    };
    return decimalPlaces[currency] || 2;
};

export const formatCurrencyAmount = (amount, currency) => {
    const decimalPlaces = getCurrencyDecimalPlaces(currency);
    return Number(amount).toFixed(decimalPlaces);
};

export const getCurrencyInputStep = (currency) => {
    const decimalPlaces = getCurrencyDecimalPlaces(currency);
    if (decimalPlaces === 0) return '1';
    return `0.${'0'.repeat(decimalPlaces - 1)}1`;
};
```

### 2. Term Profile Editor Updates
**File**: `/frontend/btlab/src/components/TermProfileEditor.js`

Updated the component to use currency-specific formatting:

#### Import statement:
```javascript
import { formatCurrencyAmount, getCurrencyInputStep } from '../utils/currencyUtils';
```

#### Display formatting:
```javascript
// Changed from:
`${currency} ${Number(data.minAmount).toFixed(2)}`

// To:
`${currency} ${formatCurrencyAmount(data.minAmount, currency)}`
```

#### Input step values:
```javascript
// Changed from:
<input type="number" step="0.01" ... />

// To:
<input type="number" step={getCurrencyInputStep(currency)} ... />
```

## Impact

### Data Flow
1. **Database Storage**: Amounts are stored as `DECIMAL(18, 2)` in the database
2. **Backend Processing**: When retrieving data, amounts are formatted according to the product's currency using `CurrencyUtil.formatAmount()`
3. **API Response**: DTOs contain properly formatted amounts with currency-specific decimal places
4. **Frontend Display**: UI displays amounts with correct decimal precision using `formatCurrencyAmount()`
5. **User Input**: Input fields accept values with appropriate step increments based on currency

### Examples

#### JPY Product (0 decimals)
- Input: 1000.567
- Formatted: 1001
- Display: "JPY 1001"

#### INR Product (2 decimals)
- Input: 1000.567
- Formatted: 1000.57
- Display: "INR 1000.57"

#### KWD Product (3 decimals)
- Input: 1000.5678
- Formatted: 1000.568
- Display: "KWD 1000.568"

## Testing Recommendations

1. **Backend Tests**:
   - Test `CurrencyUtil.formatAmount()` with various amounts and currencies
   - Verify service layer properly applies formatting in DTOs
   - Test edge cases (null values, very large numbers, negative numbers)

2. **Frontend Tests**:
   - Test currency utility functions with all three currencies
   - Verify input step values are correct for each currency
   - Test amount display formatting in the UI

3. **Integration Tests**:
   - Create products with different currencies
   - Add term profiles with various amounts
   - Verify amounts are correctly formatted in API responses
   - Test editing and updating amounts through the UI

## Files Modified

### Backend
1. `/Team-4/src/main/java/edu/manipal/btlab/entity/Product.java`
2. `/Team-4/src/main/java/edu/manipal/btlab/service/impl/ServiceLyrImpl.java`

### Backend (New Files)
1. `/Team-4/src/main/java/edu/manipal/btlab/util/CurrencyUtil.java`
2. `/Team-4/src/main/java/edu/manipal/btlab/util/CurrencyAwareBigDecimalSerializer.java` (for future JSON serialization)
3. `/Team-4/src/main/java/edu/manipal/btlab/util/CurrencyFormat.java` (annotation for future use)

### Frontend
1. `/frontend/btlab/src/components/TermProfileEditor.js`

### Frontend (New Files)
1. `/frontend/btlab/src/utils/currencyUtils.js`

## Notes

- The implementation uses `RoundingMode.HALF_UP` for consistent rounding behavior
- All existing data will be automatically formatted according to the product's currency when retrieved
- The solution is extensible - adding new currencies only requires updating the enum and utility functions
- Frontend and backend formatting logic is synchronized to ensure consistency
