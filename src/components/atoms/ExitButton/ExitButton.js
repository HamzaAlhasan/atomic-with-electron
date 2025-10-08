import React, { useEffect } from 'react';
import { Button } from '@mui/material';
import { ExitToApp } from '@mui/icons-material';

const ExitButton = () => {
  const handleExit = (e) => {
    console.log('Exit button clicked!', e);
    console.log('window.electronAPI available:', !!window.electronAPI);

    // Check if we're running in Electron
    if (window.electronAPI) {
      console.log('Calling quitApp...');
      window.electronAPI
        .quitApp()
        .then(() => {
          console.log('quitApp promise resolved');
        })
        .catch((err) => {
          console.error('quitApp error:', err);
        });
    } else {
      // Fallback for web version
      console.log('Not in Electron, closing window');
      window.close();
    }
  };

  // Hidden instructor shortcut (Cmd+Enter on Mac, Ctrl+Enter on Windows)
  useEffect(() => {
    const handleKeyDown = (e) => {
      console.log(
        'Key pressed:',
        e.key,
        'Ctrl:',
        e.ctrlKey,
        'Meta:',
        e.metaKey
      );

      // Check for both metaKey (Mac) and ctrlKey (Windows)
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        console.log('Instructor shortcut activated!');
        e.preventDefault();
        e.stopPropagation();

        if (window.electronAPI) {
          console.log('Calling instructorQuit...');
          window.electronAPI
            .instructorQuit()
            .then(() => {
              console.log('instructorQuit promise resolved');
            })
            .catch((err) => {
              console.error('instructorQuit error:', err);
            });
        }
      }
    };

    console.log('Setting up keyboard listener for instructor shortcut');
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      console.log('Removing keyboard listener');
      document.removeEventListener('keydown', handleKeyDown);
    };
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
        transition: 'all 0.3s ease',
      }}
    >
      Exit Application
    </Button>
  );
};

export default ExitButton;
