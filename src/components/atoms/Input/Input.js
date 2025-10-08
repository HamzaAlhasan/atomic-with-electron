import React from 'react';
import { TextField } from '@mui/material';

const Input = ({ 
  label, 
  value, 
  onChange, 
  placeholder,
  type = 'text',
  variant = 'outlined',
  size = 'medium',
  fullWidth = false,
  error = false,
  helperText,
  ...props 
}) => {
  return (
    <TextField
      label={label}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      type={type}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      error={error}
      helperText={helperText}
      {...props}
    />
  );
};

export default Input;
