/**
 * IPC Handlers
 * Handles inter-process communication between main and renderer
 */

const { ipcMain, dialog, shell } = require('electron');
const fs = require('fs');
const path = require('path');

class IPCHandlers {
  /**
   * Initialize all IPC handlers
   */
  initialize() {
    console.log('Initializing IPC handlers...');

    // Window controls
    this.setupWindowHandlers();
    
    // File operations
    this.setupFileHandlers();
    
    // Data operations
    this.setupDataHandlers();
    
    // Navigation
    this.setupNavigationHandlers();
    
    console.log('IPC handlers initialized');
  }

  /**
   * Window control handlers
   */
  setupWindowHandlers() {
    ipcMain.handle('window:minimize', (event) => {
      const window = require('electron').BrowserWindow.fromWebContents(event.sender);
      window.minimize();
    });

    ipcMain.handle('window:maximize', (event) => {
      const window = require('electron').BrowserWindow.fromWebContents(event.sender);
      if (window.isMaximized()) {
        window.unmaximize();
      } else {
        window.maximize();
      }
    });

    ipcMain.handle('window:close', (event) => {
      const window = require('electron').BrowserWindow.fromWebContents(event.sender);
      window.close();
    });
  }

  /**
   * File operation handlers
   */
  setupFileHandlers() {
    // Read file
    ipcMain.handle('file:read', async (event, filePath) => {
      try {
        const data = fs.readFileSync(filePath, 'utf8');
        return { success: true, data };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Write file
    ipcMain.handle('file:write', async (event, filePath, data) => {
      try {
        fs.writeFileSync(filePath, data, 'utf8');
        return { success: true };
      } catch (error) {
        return { success: false, error: error.message };
      }
    });

    // Open dialog
    ipcMain.handle('dialog:open', async (event, options) => {
      const window = require('electron').BrowserWindow.fromWebContents(event.sender);
      return await dialog.showOpenDialog(window, options);
    });

    // Save dialog
    ipcMain.handle('dialog:save', async (event, options) => {
      const window = require('electron').BrowserWindow.fromWebContents(event.sender);
      return await dialog.showSaveDialog(window, options);
    });
  }

  /**
   * Data operation handlers
   */
  setupDataHandlers() {
    // Get app path
    ipcMain.handle('app:getPath', (event, name) => {
      return require('electron').app.getPath(name);
    });

    // Get app version
    ipcMain.handle('app:getVersion', () => {
      return require('electron').app.getVersion();
    });

    // Open external link
    ipcMain.handle('shell:openExternal', async (event, url) => {
      await shell.openExternal(url);
    });

    // Show item in folder
    ipcMain.handle('shell:showItemInFolder', (event, fullPath) => {
      shell.showItemInFolder(fullPath);
    });
  }

  /**
   * Navigation handlers
   */
  setupNavigationHandlers() {
    ipcMain.handle('navigation:canGoBack', (event) => {
      return event.sender.canGoBack();
    });

    ipcMain.handle('navigation:canGoForward', (event) => {
      return event.sender.canGoForward();
    });

    ipcMain.handle('navigation:goBack', (event) => {
      if (event.sender.canGoBack()) {
        event.sender.goBack();
      }
    });

    ipcMain.handle('navigation:goForward', (event) => {
      if (event.sender.canGoForward()) {
        event.sender.goForward();
      }
    });
  }
}

module.exports = new IPCHandlers();
