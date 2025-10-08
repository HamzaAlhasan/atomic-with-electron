import React from 'react';
import { Box, Container } from '@mui/material';
import Header from '../../organisms/Header';
import Footer from '../../organisms/Footer';

const MainLayout = ({ 
  children, 
  selectedPage = 'home',
  onSearch,
  maxWidth = 'lg',
  sx = {}
}) => {
  return (
    <Box 
      sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        minHeight: '100vh',
        ...sx
      }}
    >
      <Header 
        selectedPage={selectedPage} 
        onSearch={onSearch}
      />
      
      <Container 
        component="main" 
        maxWidth={maxWidth}
        sx={{ 
          flexGrow: 1, 
          py: 4,
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {children}
      </Container>
      
      <Footer />
    </Box>
  );
};

export default MainLayout;
