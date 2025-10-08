# Exam Application - Secure Electron App 🔒

This is a secure exam application built with React and Electron that prevents students from accessing system functions during exams.

## Security Features 🛡️

### ✅ Implemented Security Measures:
- **Kiosk Mode**: Blocks most system access (no dock/taskbar)
- **Blocked Shortcuts**: Prevents Alt+Tab, Cmd+Tab, F11, F12, Escape, etc.
- **No Context Menu**: Right-click is disabled
- **No Text Selection**: Prevents copying text
- **No Copy/Paste**: Blocks Ctrl+C, Ctrl+V, Cmd+C, Cmd+V, etc.
- **No Cut Operations**: Blocks Ctrl+X, Cmd+X
- **No Select All**: Blocks Ctrl+A, Cmd+A
- **No Undo/Redo**: Blocks Ctrl+Z, Cmd+Z, Ctrl+Y, Cmd+Y
- **No Drag & Drop**: Prevents drag and drop operations
- **No Screenshots**: Blocks Cmd+Shift+3/4, Cmd+Ctrl+Shift+3/4 (macOS)
- **No Save Dialog**: Blocks Ctrl+S (Windows)
- **No Dev Tools**: F12 and Cmd+Option+I are blocked
- **Single Instance**: Only one instance can run at a time
- **No Navigation**: Cannot navigate away from the app
- **No New Windows**: Prevents opening new windows/tabs
- **Emergency Exit**: Title bar close button available if shortcuts fail

### 🎯 Student Controls:
- **Typing**: Students can type in exam fields
- **Backspace**: Students can delete text
- **Exit Button**: Students can quit the exam (bottom-right corner)
- **Window Resize**: Students can resize window if needed

### 👨‍🏫 Instructor Controls:
- **Hidden Shortcut**: Cmd+Enter (Mac) / Ctrl+Enter (Windows) to quit
- **Only instructors know this shortcut**
- **Emergency Exit**: Title bar close button (if hidden shortcut fails)

## Installation & Usage 🚀

### Development Mode:
```bash
# Install dependencies
npm install

# Start React development server
npm start

# In another terminal, start Electron
npm run electron-dev
```

### Production Build:
```bash
# Build React app
npm run build

# Package Electron app
npm run electron-pack
```

## Security Limitations ⚠️

**Important**: While this app provides strong security measures, it cannot completely prevent:
- Screenshots (system-level limitation)
- Screen recording (system-level limitation)
- Hardware-based cheating methods

**Recommended Additional Security**:
- Use proctoring software
- Monitor network traffic
- Implement time limits
- Randomize question order
- Use secure exam environments

## File Structure 📁

```
├── public/
│   ├── electron.js          # Main Electron process
│   └── preload.js           # Secure communication bridge
├── src/
│   ├── components/
│   │   └── atoms/
│   │       └── ExitButton/  # Updated with Electron support
│   └── App.js               # Main React app
└── package.json             # Updated with Electron dependencies
```

## How It Works 🔧

1. **Electron Process** (`public/electron.js`):
   - Creates kiosk-mode window
   - Blocks system shortcuts
   - Prevents navigation
   - Handles quit commands

2. **Preload Script** (`public/preload.js`):
   - Secure communication bridge
   - Exposes limited API to React
   - Blocks additional shortcuts in renderer

3. **ExitButton Component**:
   - Regular exit button for students
   - Hidden instructor shortcut (Cmd+Enter)
   - Works in both Electron and web versions

## Testing the Security 🔍

1. **Try these shortcuts** (they should be blocked):
   - Alt+Tab / Cmd+Tab
   - F11, F12, Escape
   - Cmd+W, Cmd+Q, Cmd+R
   - **Copy/Paste**: Ctrl+C, Ctrl+V, Cmd+C, Cmd+V
   - **Cut**: Ctrl+X, Cmd+X
   - **Select All**: Ctrl+A, Cmd+A
   - **Undo/Redo**: Ctrl+Z, Cmd+Z, Ctrl+Y, Cmd+Y
   - **Screenshots**: Cmd+Shift+3/4, Cmd+Ctrl+Shift+3/4 (macOS)
   - **Save Dialog**: Ctrl+S (Windows)
   - Right-click context menu
   - Drag and drop operations

2. **Try these actions** (they should work):
   - Typing in exam fields
   - Using backspace
   - Clicking the Exit button
   - Cmd+Enter (instructor shortcut)
   - Resizing the window

## Building for Distribution 📦

The app is configured to build for:
- **macOS**: `.app` bundle
- **Windows**: `.exe` installer
- **Linux**: AppImage

Built files will be in the `dist/` directory.

## Support 🆘

If you encounter issues:
1. Check that all dependencies are installed
2. Ensure you're using Node.js 16+ 
3. Try running in development mode first
4. Check the console for error messages

---

**Note**: This is a legitimate educational tool for conducting secure online exams. Always follow your institution's exam policies and local regulations.

