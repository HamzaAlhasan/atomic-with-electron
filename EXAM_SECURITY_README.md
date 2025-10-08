# Exam Application - Secure Electron App 🔒

This is a secure exam application built with React and Electron that prevents students from accessing system functions during exams.

## Security Features 🛡️

### ✅ Implemented Security Measures:

- **Kiosk Mode**: Blocks most system access (no dock/taskbar)
- **Fullscreen Mode**: App runs in fullscreen with no window frame or menu bar
- **Always On Top**: Window stays above all other windows with screen-saver level priority
- **No Menu Bar**: Application menu completely removed
- **Hidden from Taskbar**: App doesn't appear in Windows taskbar
- **Blocked Shortcuts**: Prevents Alt+Tab, Win+Tab, Cmd+Tab, F11, F12, Escape, etc.
- **Blocked Windows Shortcuts**: Win+D, Win+L, Win+Arrow keys, Ctrl+Shift+Esc, etc.
- **No Context Menu**: Right-click is disabled
- **No Text Selection**: Prevents copying text
- **No Copy/Paste**: Blocks Ctrl+C, Ctrl+V, Cmd+C, Cmd+V, etc.
- **No Cut Operations**: Blocks Ctrl+X, Cmd+X
- **No Select All**: Blocks Ctrl+A, Cmd+A
- **No Undo/Redo**: Blocks Ctrl+Z, Cmd+Z, Ctrl+Y, Cmd+Y
- **No Drag & Drop**: Prevents drag and drop operations
- **No Screenshots**: Blocks Print Screen, Win+Shift+S (Windows), Cmd+Shift+3/4 (macOS)
- **No Save Dialog**: Blocks Ctrl+S
- **No Dev Tools**: F12 and Cmd+Option+I are blocked
- **Single Instance**: Only one instance can run at a time
- **No Navigation**: Cannot navigate away from the app
- **No New Windows**: Prevents opening new windows/tabs
- **Auto-Refocus**: Window automatically refocuses if it loses focus

### 🎯 Student Controls:

- **Typing**: Students can type in exam fields
- **Backspace**: Students can delete text
- **Exit Button**: Students can quit the exam (bottom-right corner)

### 👨‍🏫 Instructor Controls:

- **Hidden Shortcut**: Cmd+Enter (Mac) / Ctrl+Enter (Windows) to quit
- **Only instructors know this shortcut**
- **Exit Button**: Same as students (bottom-right corner)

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

- **Screenshots**: System-level limitation (though we block Print Screen and Snip & Sketch shortcuts)
- **Screen recording**: System-level limitation
- **Hardware-based cheating methods**: External cameras, phones, etc.
- **Windows touchpad gestures**: 3-finger desktop switching and other precision touchpad gestures are handled at the driver level and cannot be blocked by Electron
- **Windows Key/Start Menu**: Pressing the Windows key will briefly show the taskbar/Start menu (OS-level limitation). However, navigation is blocked - users cannot switch apps or interact with the Start menu
- **Ctrl+Alt+Delete**: Windows security screen intentionally cannot be blocked by applications
- **System-level shortcuts**: Some OS-level shortcuts may still work depending on Windows configuration and drivers

**Note on Windows Key Behavior**: When the Windows key is pressed, Windows will briefly show the taskbar and Start menu at the OS/kernel level - this happens before any application can intercept it. However, our app immediately refocuses and prevents any actual navigation or app switching. The taskbar appearance is cosmetic only; users cannot interact with it or switch away from the exam. This is the maximum security achievable by an Electron application without kernel-level drivers.

**Note on Windows Gestures**: Touchpad gestures like 3-finger swipe to switch desktops are handled at the hardware/driver level by Windows. While we've implemented the maximum security available to Electron applications (kiosk mode, always-on-top, fullscreen), these gestures cannot be completely blocked through software alone.

**Recommended Additional Security**:

- Use proctoring software
- Monitor network traffic
- Implement time limits
- Randomize question order
- Use secure exam environments
- Disable external monitors before starting exam
- Consider disabling touchpad gestures in Windows Settings before exam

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

   - **Task Switching**: Alt+Tab, Alt+Shift+Tab (Windows), Cmd+Tab (macOS)
   - **Function Keys**: F11, F12, Escape, F5, F1-F10
   - **Window Controls**: Cmd+W, Cmd+Q, Cmd+R, Ctrl+W, Ctrl+Q, Ctrl+R
   - **Copy/Paste**: Ctrl+C, Ctrl+V, Cmd+C, Cmd+V
   - **Cut**: Ctrl+X, Cmd+X
   - **Select All**: Ctrl+A, Cmd+A
   - **Undo/Redo**: Ctrl+Z, Cmd+Z, Ctrl+Y, Cmd+Y
   - **Screenshots**:
     - macOS: Cmd+Shift+3/4, Cmd+Ctrl+Shift+3/4
     - Windows: Print Screen, Alt+Print Screen, Win+Shift+S
   - **Windows Shortcuts**:
     - Win+D (Show Desktop)
     - Win+Tab (Task View)
     - Win+L (Lock)
     - Win+Arrow keys (Snap windows)
     - Ctrl+Shift+Esc (Task Manager)
     - Ctrl+Escape (Start Menu)
   - **Save Dialog**: Ctrl+S
   - Right-click context menu
   - Drag and drop operations

2. **Try these actions** (they should work):

   - Typing in exam fields
   - Using backspace
   - Clicking the Exit button
   - Ctrl+Enter / Cmd+Enter (instructor shortcut)

3. **Known limitations** (cannot be blocked):
   - 3-finger touchpad gestures on Windows (driver-level)
   - Ctrl+Alt+Delete (Windows security feature)
   - Physical hardware attacks (unplugging monitors, etc.)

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
