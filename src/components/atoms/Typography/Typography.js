import React from 'react';
import { Typography as MuiTypography } from '@mui/material';

const Typography = ({ 
  children, 
  variant = 'body1', 
  color = 'inherit',
  align = 'inherit',
  component,
  ...props 
}) => {
  return (
    <MuiTypography
      variant={variant}
      color={color}
      align={align}
      component={component}
      {...props}
    >
      {children}
    </MuiTypography>
  );
};

export default Typography;
