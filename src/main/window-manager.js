/**
 * Window Manager
 * Handles creation and management of browser windows
 */

const { BrowserWindow, screen } = require('electron');
const path = require('path');

class WindowManager {
  constructor() {
    this.windows = new Map();
  }

  /**
   * Create the main browser window
   */
  createMainWindow(options = {}) {
    const { width, height } = screen.getPrimaryDisplay().workAreaSize;
    
    const defaultOptions = {
      width: Math.floor(width * 0.8),
      height: Math.floor(height * 0.8),
      minWidth: 800,
      minHeight: 600,
      frame: true,
      titleBarStyle: 'default',
      backgroundColor: '#1a1a1a',
      show: false, // Show when ready to prevent flicker
      webPreferences: {
        preload: path.join(__dirname, '../preload/preload.js'),
        contextIsolation: true,
        nodeIntegration: false,
        webviewTag: true,
        sandbox: false
      }
    };

    const windowOptions = { ...defaultOptions, ...options };
    const window = new BrowserWindow(windowOptions);

    // Show window when ready
    window.once('ready-to-show', () => {
      window.show();
    });

    // Center window
    window.center();

    // Store window reference
    this.windows.set(window.id, window);

    // Remove from map when closed
    window.on('closed', () => {
      this.windows.delete(window.id);
    });

    return window;
  }

  /**
   * Create an incognito/private window
   */
  createIncognitoWindow() {
    const window = this.createMainWindow({
      title: 'vOrbit - Private Browsing',
      backgroundColor: '#0d0d0d'
    });

    // Mark as incognito
    window.isIncognito = true;

    // Load with incognito parameter
    const indexPath = path.join(__dirname, '../../views/index.html');
    window.loadFile(indexPath, { query: { incognito: 'true' } });

    return window;
  }

  /**
   * Get all windows
   */
  getAllWindows() {
    return Array.from(this.windows.values());
  }

  /**
   * Get window by ID
   */
  getWindow(id) {
    return this.windows.get(id);
  }

  /**
   * Close all windows
   */
  closeAll() {
    this.windows.forEach(window => {
      if (!window.isDestroyed()) {
        window.close();
      }
    });
  }
}

module.exports = new WindowManager();
