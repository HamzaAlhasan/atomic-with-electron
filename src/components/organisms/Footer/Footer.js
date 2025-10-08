import React from 'react';
import { Box, Container, Grid, Divider } from '@mui/material';
import { GitHub, LinkedIn, Twitter } from '@mui/icons-material';
import Typography from '../../atoms/Typography';
import Button from '../../atoms/Button';

const Footer = () => {
  return (
    <Box 
      component="footer" 
      sx={{ 
        bgcolor: 'primary.dark', 
        color: 'primary.contrastText',
        py: 4,
        mt: 'auto'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Atomic Design
            </Typography>
            <Typography variant="body2" color="inherit">
              A methodology for creating design systems with atoms, molecules, 
              organisms, templates, and pages.
            </Typography>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Quick Links
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button 
                variant="text" 
                color="inherit" 
                size="small"
                sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
              >
                Documentation
              </Button>
              <Button 
                variant="text" 
                color="inherit" 
                size="small"
                sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
              >
                Examples
              </Button>
              <Button 
                variant="text" 
                color="inherit" 
                size="small"
                sx={{ justifyContent: 'flex-start', textTransform: 'none' }}
              >
                GitHub
              </Button>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom>
              Connect
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                startIcon={<GitHub />}
              >
                GitHub
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                startIcon={<LinkedIn />}
              >
                LinkedIn
              </Button>
              <Button
                variant="outlined"
                color="inherit"
                size="small"
                startIcon={<Twitter />}
              >
                Twitter
              </Button>
            </Box>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 3, borderColor: 'primary.light' }} />
        
        <Typography variant="body2" align="center" color="inherit">
          © 2025 Atomic Design Demo. Built with React & MUI.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;
