/**
 * vOrbit Browser - Main Process
 * Version: 0.1.0
 * Company: Viswakarma Industries
 * Powered by: Vishwakarma Express
 * AI: NeuroX AI
 */

const { app, BrowserWindow, protocol, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

// Import main process modules
const WindowManager = require('./src/main/window-manager');
const ProtocolHandler = require('./src/main/protocol-handler');
const MenuBuilder = require('./src/main/menu');
const IPCHandlers = require('./src/main/ipc-handlers');
const DownloadManager = require('./src/main/download-manager');

let mainWindow = null;
const isDev = process.argv.includes('--dev');

// App configuration
const APP_CONFIG = {
  name: 'vOrbit',
  version: '0.1.0',
  company: 'Viswakarma Industries',
  poweredBy: 'Vishwakarma Express',
  ai: 'NeuroX AI'
};

/**
 * Initialize the application
 */
function initialize() {
  console.log(`Starting ${APP_CONFIG.name} v${APP_CONFIG.version}`);
  console.log(`Company: ${APP_CONFIG.company}`);
  console.log(`Powered by: ${APP_CONFIG.poweredBy}`);
  console.log(`AI: ${APP_CONFIG.ai}`);
  
  // Set app user model ID for Windows
  if (process.platform === 'win32') {
    app.setAppUserModelId(APP_CONFIG.name);
  }
  
  // Register custom protocol before app is ready
  protocol.registerSchemesAsPrivileged([
    {
      scheme: 'vorbit',
      privileges: {
        standard: true,
        secure: true,
        supportFetchAPI: true,
        corsEnabled: false
      }
    }
  ]);
}

/**
 * Create the main browser window
 */
function createWindow() {
  // Create window using WindowManager
  mainWindow = WindowManager.createMainWindow({
    width: 1280,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    icon: path.join(__dirname, 'icons/vorbit.png'),
    webPreferences: {
      preload: path.join(__dirname, 'src/preload/preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true,
      sandbox: false
    }
  });

  // Load the main browser interface
  mainWindow.loadFile('views/index.html');

  // Open DevTools in development mode
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  // Handle window close
  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Build and set application menu
  const menu = MenuBuilder.buildMenu(mainWindow);
  
  return mainWindow;
}

/**
 * App ready event
 */
app.whenReady().then(() => {
  // Register custom protocol handler
  ProtocolHandler.register();
  
  // Create main window
  createWindow();
  
  // Initialize IPC handlers
  IPCHandlers.initialize();
  
  // Initialize download manager
  DownloadManager.initialize();
  
  // macOS: Re-create window when dock icon is clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

/**
 * Quit when all windows are closed (except on macOS)
 */
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

/**
 * Handle app quit
 */
app.on('will-quit', () => {
  console.log('vOrbit shutting down...');
});

/**
 * Security: Prevent navigation to external protocols
 */
app.on('web-contents-created', (event, contents) => {
  contents.on('will-navigate', (event, navigationUrl) => {
    const parsedUrl = new URL(navigationUrl);
    
    // Allow only http, https, and vorbit protocols
    if (!['http:', 'https:', 'vorbit:'].includes(parsedUrl.protocol)) {
      event.preventDefault();
    }
  });
});

// Initialize the app
initialize();
