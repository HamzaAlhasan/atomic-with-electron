import React from 'react';
import { Box, Container, Paper } from '@mui/material';

const AuthPageTemplate = ({ 
  children,
  maxWidth = 'sm'
}) => {
  return (
    <Box 
      sx={{ 
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'grey.50',
        py: 4
      }}
    >
      <Container maxWidth={maxWidth}>
        <Paper 
          elevation={3}
          sx={{ 
            p: 4,
            borderRadius: 2,
            textAlign: 'center'
          }}
        >
          {children}
        </Paper>
      </Container>
    </Box>
  );
};

export default AuthPageTemplate;


