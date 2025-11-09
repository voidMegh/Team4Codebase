package edu.manipal.btlab.util;

import edu.manipal.btlab.entity.Product;

import java.math.BigDecimal;
import java.math.RoundingMode;

public class CurrencyUtil {
    
    /**
     * Formats a BigDecimal amount according to the currency's decimal place requirements
     * JPY: 0 decimal places
     * INR: 2 decimal places
     * KWD: 3 decimal places
     */
    public static BigDecimal formatAmount(BigDecimal amount, Product.Currency currency) {
        if (amount == null) {
            return null;
        }
        return amount.setScale(currency.getDecimalPlaces(), RoundingMode.HALF_UP);
    }
}
