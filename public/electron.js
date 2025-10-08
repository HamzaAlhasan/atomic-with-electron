const { app, BrowserWindow, globalShortcut, ipcMain } = require('electron');
const path = require('path');
const isDev = process.env.ELECTRON_IS_DEV === 'true';

let mainWindow;

function createWindow() {
  // Create the browser window with exam security settings
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    kiosk: true, // This blocks most system access
    webSecurity: true,
    nodeIntegration: false,
    contextIsolation: true,
    show: false,
    titleBarStyle: 'default', // Keep title bar for emergency exit
    frame: true, // Keep frame for emergency exit
    resizable: true, // Allow resizing
    maximizable: true, // Allow maximizing
    minimizable: false, // Prevent minimizing
    closable: true, // Allow closing via title bar (emergency exit)
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js')
    }
  });

  // Load the app
  const startUrl = isDev 
    ? 'http://localhost:3000' 
    : `file://${path.join(__dirname, '../build/index.html')}`;
  
  mainWindow.loadURL(startUrl);

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Focus the window
    mainWindow.focus();
    
    // Prevent losing focus (but allow emergency exit)
    mainWindow.on('blur', () => {
      // Only refocus if not closing
      if (!mainWindow.isDestroyed()) {
        mainWindow.focus();
      }
    });
  });

  // Security: Prevent navigation away from the app
  mainWindow.webContents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);
    
    if (parsedUrl.origin !== startUrl) {
      event.preventDefault();
    }
  });

  // Security: Prevent new window creation
  mainWindow.webContents.setWindowOpenHandler(() => {
    return { action: 'deny' };
  });

  // Security: Disable context menu
  mainWindow.webContents.on('context-menu', (e) => {
    e.preventDefault();
  });

  // Security: Disable dev tools in production
  if (!isDev) {
    mainWindow.webContents.on('devtools-opened', () => {
      mainWindow.webContents.closeDevTools();
    });
  }

  // Security: Block common shortcuts
  mainWindow.webContents.on('before-input-event', (event, input) => {
    const blockedKeys = [
      'F11', 'F12', 'Escape', 'F5', 'F1', 'F2', 'F3', 'F4', 'F6', 'F7', 'F8', 'F9', 'F10'
    ];
    
    const blockedCombinations = [
      { key: 'Tab', modifiers: ['meta'] }, // Cmd+Tab
      { key: 'Tab', modifiers: ['alt'] },  // Alt+Tab
      { key: 'Tab', modifiers: ['ctrl'] }, // Ctrl+Tab
      { key: 'w', modifiers: ['meta'] },   // Cmd+W
      { key: 'q', modifiers: ['meta'] },   // Cmd+Q
      { key: 'r', modifiers: ['meta'] },   // Cmd+R
      { key: 't', modifiers: ['meta'] },    // Cmd+T
      { key: 'n', modifiers: ['meta'] },    // Cmd+N
      { key: 'h', modifiers: ['meta'] },   // Cmd+H
      { key: 'm', modifiers: ['meta'] },    // Cmd+M
      { key: 'w', modifiers: ['ctrl'] },   // Ctrl+W
      { key: 'q', modifiers: ['ctrl'] },   // Ctrl+Q
      { key: 'r', modifiers: ['ctrl'] },   // Ctrl+R
      { key: 't', modifiers: ['ctrl'] },    // Ctrl+T
      { key: 'n', modifiers: ['ctrl'] },    // Ctrl+N
      { key: 'c', modifiers: ['meta'] },    // Cmd+C (Copy)
      { key: 'c', modifiers: ['ctrl'] },   // Ctrl+C (Copy)
      { key: 'v', modifiers: ['meta'] },    // Cmd+V (Paste)
      { key: 'v', modifiers: ['ctrl'] },    // Ctrl+V (Paste)
      { key: 'x', modifiers: ['meta'] },    // Cmd+X (Cut)
      { key: 'x', modifiers: ['ctrl'] },    // Ctrl+X (Cut)
      { key: 'a', modifiers: ['meta'] },    // Cmd+A (Select All)
      { key: 'a', modifiers: ['ctrl'] },   // Ctrl+A (Select All)
      { key: 'z', modifiers: ['meta'] },    // Cmd+Z (Undo)
      { key: 'z', modifiers: ['ctrl'] },    // Ctrl+Z (Undo)
      { key: 'y', modifiers: ['meta'] },    // Cmd+Y (Redo)
      { key: 'y', modifiers: ['ctrl'] },    // Ctrl+Y (Redo)
      { key: 's', modifiers: ['ctrl'] },    // Ctrl+S (Save)
      // macOS Screenshot shortcuts
      { key: '3', modifiers: ['meta', 'shift'] }, // Cmd+Shift+3
      { key: '4', modifiers: ['meta', 'shift'] }, // Cmd+Shift+4
      { key: '3', modifiers: ['meta', 'ctrl', 'shift'] }, // Cmd+Ctrl+Shift+3
      { key: '4', modifiers: ['meta', 'ctrl', 'shift'] }, // Cmd+Ctrl+Shift+4
    ];

    // Block single keys
    if (blockedKeys.includes(input.key)) {
      event.preventDefault();
      return;
    }

    // Block key combinations
    for (const combo of blockedCombinations) {
      if (input.key === combo.key && 
          combo.modifiers.every(mod => input[mod + 'Key'])) {
        event.preventDefault();
        return;
      }
    }
  });

  // Handle window closed
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// App event handlers
app.whenReady().then(() => {
  createWindow();

  // Security: Disable global shortcuts
  globalShortcut.register('CommandOrControl+Tab', () => {
    // Block Alt+Tab / Cmd+Tab
  });

  globalShortcut.register('CommandOrControl+Shift+Tab', () => {
    // Block Alt+Shift+Tab / Cmd+Shift+Tab
  });

  globalShortcut.register('CommandOrControl+W', () => {
    // Block Cmd+W / Ctrl+W
  });

  globalShortcut.register('CommandOrControl+Q', () => {
    // Block Cmd+Q / Ctrl+Q
  });

  globalShortcut.register('F11', () => {
    // Block F11
  });

  globalShortcut.register('F12', () => {
    // Block F12
  });

  // Block screenshot shortcuts (macOS)
  globalShortcut.register('Command+Shift+3', () => {
    // Block Cmd+Shift+3 (Screenshot to desktop)
  });

  globalShortcut.register('Command+Shift+4', () => {
    // Block Cmd+Shift+4 (Screenshot selection to desktop)
  });

  globalShortcut.register('Command+Control+Shift+3', () => {
    // Block Cmd+Ctrl+Shift+3 (Screenshot to clipboard)
  });

  globalShortcut.register('Command+Control+Shift+4', () => {
    // Block Cmd+Ctrl+Shift+4 (Screenshot selection to clipboard)
  });

  // Block save shortcut (Windows)
  globalShortcut.register('Control+S', () => {
    // Block Ctrl+S (Save dialog)
  });

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Security: Prevent app from quitting unless explicitly allowed
app.on('before-quit', (event) => {
  // Only allow quit if it's from our IPC handler
  if (!global.allowQuit) {
    event.preventDefault();
  }
});

// IPC handlers for communication with React app
ipcMain.handle('quit-app', () => {
  global.allowQuit = true;
  app.quit();
});

ipcMain.handle('instructor-quit', () => {
  global.allowQuit = true;
  app.quit();
});

// Security: Prevent multiple instances
const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

