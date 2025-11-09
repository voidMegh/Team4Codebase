package edu.manipal.btlab.util;

import com.fasterxml.jackson.core.JsonGenerator;
import com.fasterxml.jackson.databind.BeanProperty;
import com.fasterxml.jackson.databind.JsonSerializer;
import com.fasterxml.jackson.databind.SerializerProvider;
import com.fasterxml.jackson.databind.ser.ContextualSerializer;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;

public class CurrencyAwareBigDecimalSerializer extends JsonSerializer<BigDecimal> implements ContextualSerializer {
    
    private final int decimalPlaces;
    
    public CurrencyAwareBigDecimalSerializer() {
        this.decimalPlaces = 2; // Default to 2 decimal places
    }
    
    public CurrencyAwareBigDecimalSerializer(int decimalPlaces) {
        this.decimalPlaces = decimalPlaces;
    }
    
    @Override
    public void serialize(BigDecimal value, JsonGenerator gen, SerializerProvider serializers) throws IOException {
        if (value == null) {
            gen.writeNull();
        } else {
            BigDecimal rounded = value.setScale(decimalPlaces, RoundingMode.HALF_UP);
            gen.writeNumber(rounded);
        }
    }
    
    @Override
    public JsonSerializer<?> createContextual(SerializerProvider prov, BeanProperty property) {
        if (property != null) {
            CurrencyFormat annotation = property.getAnnotation(CurrencyFormat.class);
            if (annotation != null) {
                return new CurrencyAwareBigDecimalSerializer(annotation.decimalPlaces());
            }
        }
        return this;
    }
}
