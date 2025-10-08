import React from 'react';
import { Box, FormHelperText } from '@mui/material';
import Input from '../../atoms/Input';
import Typography from '../../atoms/Typography';

const FormField = ({ 
  label, 
  error, 
  helperText,
  required = false,
  register,
  name,
  validation,
  ...inputProps 
}) => {
  // Support both react-hook-form and regular usage
  const inputRegister = register ? register(name, validation) : {};
  
  return (
    <Box sx={{ mb: 2 }}>
      {label && (
        <Typography 
          variant="body2" 
          component="label" 
          sx={{ 
            display: 'block', 
            mb: 1, 
            textAlign: 'left',
            fontWeight: 500 
          }}
        >
          {label}
          {required && (
            <Typography component="span" color="error.main">
              {' *'}
            </Typography>
          )}
        </Typography>
      )}
      
      <Input 
        {...inputProps}
        {...inputRegister}
        error={!!error}
        fullWidth
      />
      
      {(error || helperText) && (
        <FormHelperText error={!!error} sx={{ mt: 1, textAlign: 'left' }}>
          {error?.message || error || helperText}
        </FormHelperText>
      )}
    </Box>
  );
};

export default FormField;
