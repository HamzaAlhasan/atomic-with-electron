const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  quitApp: () => ipcRenderer.invoke('quit-app'),
  instructorQuit: () => ipcRenderer.invoke('instructor-quit'),

  // Security: Block common shortcuts in renderer
  blockShortcuts: () => {
    document.addEventListener('keydown', (e) => {
      // Allow Ctrl+Enter and Cmd+Enter (instructor quit shortcut)
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
        console.log('Instructor shortcut detected in preload');
        return; // Allow this shortcut to pass through
      }

      // Block F11, F12, Escape
      if (['F11', 'F12', 'Escape'].includes(e.key)) {
        e.preventDefault();
        return false;
      }

      // Block Cmd+Tab, Alt+Tab, Ctrl+Tab
      if (e.key === 'Tab' && (e.metaKey || e.altKey || e.ctrlKey)) {
        e.preventDefault();
        return false;
      }

      // Block Cmd+W, Cmd+Q, Cmd+R, etc.
      if (e.metaKey && ['w', 'q', 'r', 't', 'n', 'h', 'm'].includes(e.key)) {
        e.preventDefault();
        return false;
      }

      // Block Ctrl+W, Ctrl+Q, Ctrl+R, etc.
      if (e.ctrlKey && ['w', 'q', 'r', 't', 'n'].includes(e.key)) {
        e.preventDefault();
        return false;
      }

      // Block Ctrl+S (Save dialog)
      if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        return false;
      }

      // Block macOS screenshot shortcuts
      if (e.metaKey && e.shiftKey && (e.key === '3' || e.key === '4')) {
        e.preventDefault();
        return false;
      }

      // Block macOS screenshot shortcuts with Ctrl
      if (
        e.metaKey &&
        e.ctrlKey &&
        e.shiftKey &&
        (e.key === '3' || e.key === '4')
      ) {
        e.preventDefault();
        return false;
      }
    });
  },

  // Security: Disable right-click context menu
  disableContextMenu: () => {
    document.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      return false;
    });
  },

  // Security: Block copy/paste operations
  blockCopyPaste: () => {
    document.addEventListener('keydown', (e) => {
      // Block copy operations
      if ((e.ctrlKey || e.metaKey) && e.key === 'c') {
        e.preventDefault();
        return false;
      }

      // Block paste operations
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        return false;
      }

      // Block cut operations
      if ((e.ctrlKey || e.metaKey) && e.key === 'x') {
        e.preventDefault();
        return false;
      }

      // Block select all
      if ((e.ctrlKey || e.metaKey) && e.key === 'a') {
        e.preventDefault();
        return false;
      }

      // Block undo/redo
      if ((e.ctrlKey || e.metaKey) && (e.key === 'z' || e.key === 'y')) {
        e.preventDefault();
        return false;
      }
    });

    // Block copy/paste via context menu
    document.addEventListener('copy', (e) => {
      e.preventDefault();
      return false;
    });

    document.addEventListener('paste', (e) => {
      e.preventDefault();
      return false;
    });

    document.addEventListener('cut', (e) => {
      e.preventDefault();
      return false;
    });

    // Block drag and drop
    document.addEventListener('dragstart', (e) => {
      e.preventDefault();
      return false;
    });

    document.addEventListener('drop', (e) => {
      e.preventDefault();
      return false;
    });
  },

  // Security: Disable dev tools
  disableDevTools: () => {
    document.addEventListener('keydown', (e) => {
      // Block F12 and Cmd+Option+I
      if (e.key === 'F12' || (e.metaKey && e.altKey && e.key === 'I')) {
        e.preventDefault();
        return false;
      }
    });
  },

  // Security: Disable text selection completely
  disableTextSelection: () => {
    // Block text selection events
    document.addEventListener('selectstart', (e) => {
      e.preventDefault();
      return false;
    });

    document.addEventListener('selectionchange', (e) => {
      // Clear any selection that might occur
      if (window.getSelection) {
        window.getSelection().removeAllRanges();
      }
    });

    // Block mouse events that could lead to selection
    document.addEventListener(
      'mousedown',
      (e) => {
        // Allow clicks on buttons and inputs (check element and all parents)
        const target = e.target;

        // Check if the element itself or any parent is a button/input/textarea
        // Also check for SVG elements (MUI buttons contain SVGs)
        if (
          target.tagName === 'BUTTON' ||
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'svg' ||
          target.tagName === 'path' ||
          target.closest('button') ||
          target.closest('input') ||
          target.closest('textarea') ||
          target.closest('svg') ||
          target.getAttribute('role') === 'button' ||
          target.closest('[role="button"]') ||
          target.classList.contains('MuiButton-root') ||
          target.closest('.MuiButton-root')
        ) {
          console.log('Allowing click on:', target.tagName);
          return; // Allow the click to proceed
        }

        // Prevent selection on other elements
        e.preventDefault();
        return false;
      },
      true
    ); // Use capture phase to ensure we catch it early

    // Clear selection on focus
    document.addEventListener('focus', () => {
      if (window.getSelection) {
        window.getSelection().removeAllRanges();
      }
    });

    // Clear selection on click
    document.addEventListener('click', () => {
      if (window.getSelection) {
        window.getSelection().removeAllRanges();
      }
    });

    // Clear selection periodically
    setInterval(() => {
      if (window.getSelection) {
        window.getSelection().removeAllRanges();
      }
    }, 100);
  },
});

// Initialize security measures when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.electronAPI.blockShortcuts();
  window.electronAPI.disableContextMenu();
  window.electronAPI.blockCopyPaste();
  window.electronAPI.disableDevTools();
  window.electronAPI.disableTextSelection();
});
