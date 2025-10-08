import React, { useEffect } from 'react';
import { Button } from '@mui/material';
import { ExitToApp } from '@mui/icons-material';

const ExitButton = () => {
  const handleExit = () => {
    console.log('Exit button clicked!');
    
    // Check if we're running in Electron
    if (window.electronAPI) {
      window.electronAPI.quitApp();
    } else {
      // Fallback for web version
      window.close();
    }
  };

  // Hidden instructor shortcut (Cmd+Enter)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey && e.key === 'Enter') {
        console.log('Instructor shortcut activated!');
        if (window.electronAPI) {
          window.electronAPI.instructorQuit();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Button
      variant="contained"
      color="error"
      startIcon={<ExitToApp />}
      onClick={handleExit}
      sx={{
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        zIndex: 10000,
        borderRadius: '25px',
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: 'bold',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        '&:hover': {
          transform: 'scale(1.05)',
          boxShadow: '0 6px 25px rgba(0,0,0,0.4)',
        },
        transition: 'all 0.3s ease'
      }}
    >
      Exit Application
    </Button>
  );
};

export default ExitButton;
