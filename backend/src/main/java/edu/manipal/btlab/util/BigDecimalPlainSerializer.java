package edu.manipal.btlab.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;

import java.io.IOException;
import java.math.BigDecimal;

/**
 * Custom JSON serializer for BigDecimal that outputs the value
 * with the scale already set (without trailing zeros beyond the scale)
 */
public class BigDecimalPlainSerializer extends JsonSerializer<BigDecimal> {
    
    @Override
    public void serialize(BigDecimal value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        if (value == null) {
            gen.writeNull();
        } else {
            // Write the BigDecimal as a number with its current scale
            // This preserves the scale set by CurrencyUtil.formatAmount()
            gen.writeNumber(value);
        }
    }
}
