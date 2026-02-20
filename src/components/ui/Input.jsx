import React from 'react';
import './Input.css';

export const Input = ({
    label,
    type = 'text',
    placeholder,
    value,
    onChange,
    error,
    className = '',
    ...props
}) => {
    return (
        <div className={`input-group ${className}`}>
            {label && <label className="input-label">{label}</label>}
            <input
                type={type}
                className={`input-field ${error ? 'input-error' : ''}`}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                {...props}
            />
            {error && <span className="input-error-msg">{error}</span>}
        </div>
    );
};
