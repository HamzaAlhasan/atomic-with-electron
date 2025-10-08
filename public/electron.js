const {
  app,
  BrowserWindow,
  globalShortcut,
  ipcMain,
  Menu,
} = require('electron');
const path = require('path');
const isDev = process.env.ELECTRON_IS_DEV === 'true';

let mainWindow;

function createWindow() {
  // Remove the menu bar completely
  Menu.setApplicationMenu(null);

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
    titleBarStyle: 'hidden', // Hide title bar for security
    frame: false, // Remove frame to prevent menu access
    resizable: true, // Allow resizing
    maximizable: true, // Allow maximizing
    minimizable: false, // Prevent minimizing
    closable: true, // Prevent closing via title bar
    alwaysOnTop: true, // Keep window on top
    fullscreen: true, // Full screen mode
    skipTaskbar: true, // Don't show in taskbar
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      enableRemoteModule: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  // Load the app
  // const startUrl = isDev
  //   ? 'http://localhost:3000'
  //   : `file://${path.join(__dirname, '../build/index.html')}`;

  const startUrl = 'http://localhost:3000';

  mainWindow.loadURL(startUrl);

  // Show window when ready
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();

    // Set window to always be on top with maximum level
    mainWindow.setAlwaysOnTop(true, 'screen-saver', 1);

    // Focus the window
    mainWindow.focus();

    // Prevent losing focus (but allow emergency exit)
    mainWindow.on('blur', () => {
      // Only refocus if not closing
      if (!mainWindow.isDestroyed()) {
        mainWindow.focus();
        mainWindow.setAlwaysOnTop(true, 'screen-saver', 1);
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
      'F11',
      'F12',
      'Escape',
      'F5',
      'F1',
      'F2',
      'F3',
      'F4',
      'F6',
      'F7',
      'F8',
      'F9',
      'F10',
    ];

    const blockedCombinations = [
      { key: 'Tab', modifiers: ['meta'] }, // Cmd+Tab
      { key: 'Tab', modifiers: ['alt'] }, // Alt+Tab
      { key: 'Tab', modifiers: ['ctrl'] }, // Ctrl+Tab
      { key: 'w', modifiers: ['meta'] }, // Cmd+W
      { key: 'q', modifiers: ['meta'] }, // Cmd+Q
      { key: 'r', modifiers: ['meta'] }, // Cmd+R
      { key: 't', modifiers: ['meta'] }, // Cmd+T
      { key: 'n', modifiers: ['meta'] }, // Cmd+N
      { key: 'h', modifiers: ['meta'] }, // Cmd+H
      { key: 'm', modifiers: ['meta'] }, // Cmd+M
      { key: 'w', modifiers: ['ctrl'] }, // Ctrl+W
      { key: 'q', modifiers: ['ctrl'] }, // Ctrl+Q
      { key: 'r', modifiers: ['ctrl'] }, // Ctrl+R
      { key: 't', modifiers: ['ctrl'] }, // Ctrl+T
      { key: 'n', modifiers: ['ctrl'] }, // Ctrl+N
      { key: 'c', modifiers: ['meta'] }, // Cmd+C (Copy)
      { key: 'c', modifiers: ['ctrl'] }, // Ctrl+C (Copy)
      { key: 'v', modifiers: ['meta'] }, // Cmd+V (Paste)
      { key: 'v', modifiers: ['ctrl'] }, // Ctrl+V (Paste)
      { key: 'x', modifiers: ['meta'] }, // Cmd+X (Cut)
      { key: 'x', modifiers: ['ctrl'] }, // Ctrl+X (Cut)
      { key: 'a', modifiers: ['meta'] }, // Cmd+A (Select All)
      { key: 'a', modifiers: ['ctrl'] }, // Ctrl+A (Select All)
      { key: 'z', modifiers: ['meta'] }, // Cmd+Z (Undo)
      { key: 'z', modifiers: ['ctrl'] }, // Ctrl+Z (Undo)
      { key: 'y', modifiers: ['meta'] }, // Cmd+Y (Redo)
      { key: 'y', modifiers: ['ctrl'] }, // Ctrl+Y (Redo)
      { key: 's', modifiers: ['ctrl'] }, // Ctrl+S (Save)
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
      if (
        input.key === combo.key &&
        combo.modifiers.every((mod) => input[mod + 'Key'])
      ) {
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
  // Block task switching (macOS)
  globalShortcut.register('Command+Tab', () => {
    // Block Cmd+Tab
    return false;
  });

  globalShortcut.register('Command+Shift+Tab', () => {
    // Block Cmd+Shift+Tab
    return false;
  });

  // Block Windows task switching
  globalShortcut.register('Alt+Tab', () => {
    // Block Alt+Tab (Windows)
    return false;
  });

  globalShortcut.register('Alt+Shift+Tab', () => {
    // Block Alt+Shift+Tab (Windows)
    return false;
  });

  // Block Windows Task Manager
  globalShortcut.register('Control+Shift+Escape', () => {
    // Block Ctrl+Shift+Esc (Windows Task Manager)
    return false;
  });

  globalShortcut.register('Control+Alt+Delete', () => {
    // Block Ctrl+Alt+Del (Windows Security Screen)
    return false;
  });

  // Note: Cannot block Windows key alone in Electron
  // We block Windows key combinations below instead

  // Block Windows + D (Show Desktop)
  globalShortcut.register('Meta+D', () => {
    return false;
  });

  // Block Windows + Tab (Task View)
  globalShortcut.register('Meta+Tab', () => {
    return false;
  });

  // Block Windows + L (Lock)
  globalShortcut.register('Meta+L', () => {
    return false;
  });

  // Block Windows + arrows (Snap windows)
  globalShortcut.register('Meta+Left', () => {
    return false;
  });

  globalShortcut.register('Meta+Right', () => {
    return false;
  });

  globalShortcut.register('Meta+Up', () => {
    return false;
  });

  globalShortcut.register('Meta+Down', () => {
    return false;
  });

  // Block Ctrl+Escape (Start Menu)
  globalShortcut.register('Control+Escape', () => {
    return false;
  });

  globalShortcut.register('CommandOrControl+Tab', () => {
    // Block Ctrl+Tab
    return false;
  });

  globalShortcut.register('CommandOrControl+Shift+Tab', () => {
    // Block Ctrl+Shift+Tab
    return false;
  });

  globalShortcut.register('CommandOrControl+W', () => {
    // Block Cmd+W / Ctrl+W
    return false;
  });

  globalShortcut.register('CommandOrControl+Q', () => {
    // Block Cmd+Q / Ctrl+Q
    return false;
  });

  globalShortcut.register('F11', () => {
    // Block F11
    return false;
  });

  globalShortcut.register('F12', () => {
    // Block F12
    return false;
  });

  // Block screenshot shortcuts (macOS)
  globalShortcut.register('Command+Shift+3', () => {
    // Block Cmd+Shift+3 (Screenshot to desktop)
    return false;
  });

  globalShortcut.register('Command+Shift+4', () => {
    // Block Cmd+Shift+4 (Screenshot selection to desktop)
    return false;
  });

  globalShortcut.register('Command+Control+Shift+3', () => {
    // Block Cmd+Ctrl+Shift+3 (Screenshot to clipboard)
    return false;
  });

  globalShortcut.register('Command+Control+Shift+4', () => {
    // Block Cmd+Ctrl+Shift+4 (Screenshot selection to clipboard)
    return false;
  });

  // Block save shortcut (Windows)
  globalShortcut.register('Control+S', () => {
    // Block Ctrl+S (Save dialog)
    return false;
  });

  // Block Windows screenshot shortcuts
  globalShortcut.register('PrintScreen', () => {
    // Block Print Screen
    return false;
  });

  globalShortcut.register('Alt+PrintScreen', () => {
    // Block Alt+Print Screen
    return false;
  });

  globalShortcut.register('Meta+Shift+S', () => {
    // Block Win+Shift+S (Windows Snip & Sketch)
    return false;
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
