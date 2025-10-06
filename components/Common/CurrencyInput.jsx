import React, { useState, useCallback } from 'react';
import { Input } from "@material-tailwind/react";

const CurrencyInput = ({label = "", value, onChange, icon = "$", className = "", disabled = false}) => {
    // Initialize display value without formatting to avoid unnecessary calculations
    const [displayValue, setDisplayValue] = useState(value.toString());

    // Memoize formatting function
    const formatNumberToCurrency = useCallback((num) => {
        return Number(num).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }, []);

    // Simplified input validation
    const handleChange = (e) => {
        const inputValue = e.target.value;

        // Only allow digits and a single decimal point
        if (/^\d*\.?\d{0,2}$/.test(inputValue) || inputValue === '') {
            setDisplayValue(inputValue);

            // Convert to number only if there's a value
            const numericValue = inputValue ? Number(inputValue) : 0;
            onChange(numericValue);
        }
    };

    // Format on blur
    const handleBlur = () => {
        if (displayValue) {
            const numericValue = Number(displayValue);
            if (!isNaN(numericValue)) {
                const formatted = formatNumberToCurrency(numericValue);
                setDisplayValue(formatted);
                onChange(Number(numericValue.toFixed(2)));
            }
        } else {
            setDisplayValue('0.00');
            onChange(0);
        }
    };

    // Remove formatting on focus
    const handleFocus = () => {
        const numericValue = Number(displayValue.replace(/,/g, ''));
        if (!isNaN(numericValue)) {
            setDisplayValue(numericValue.toString());
        }
    };

    return (
        <Input
            type="text"
            label={label}
            icon={icon}
            className={className}
            value={displayValue}
            onChange={handleChange}
            onBlur={handleBlur}
            onFocus={handleFocus}
            autoComplete="off"
            maxLength={13}
            disabled={disabled}
        />
    );
};

export default CurrencyInput;