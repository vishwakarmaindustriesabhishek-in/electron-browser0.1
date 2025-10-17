/**
 * Preload Script
 * Exposes safe APIs to the renderer process
 */

const { contextBridge, ipcRenderer } = require('electron');

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
contextBridge.exposeInMainWorld('electronAPI', {
  // App info
  getAppVersion: () => ipcRenderer.invoke('app:getVersion'),
  getAppPath: (name) => ipcRenderer.invoke('app:getPath', name),

  // Window controls
  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  maximizeWindow: () => ipcRenderer.invoke('window:maximize'),
  closeWindow: () => ipcRenderer.invoke('window:close'),

  // File operations
  readFile: (filePath) => ipcRenderer.invoke('file:read', filePath),
  writeFile: (filePath, data) => ipcRenderer.invoke('file:write', filePath, data),
  openDialog: (options) => ipcRenderer.invoke('dialog:open', options),
  saveDialog: (options) => ipcRenderer.invoke('dialog:save', options),

  // Navigation
  canGoBack: () => ipcRenderer.invoke('navigation:canGoBack'),
  canGoForward: () => ipcRenderer.invoke('navigation:canGoForward'),
  goBack: () => ipcRenderer.invoke('navigation:goBack'),
  goForward: () => ipcRenderer.invoke('navigation:goForward'),

  // Shell operations
  openExternal: (url) => ipcRenderer.invoke('shell:openExternal', url),
  showItemInFolder: (fullPath) => ipcRenderer.invoke('shell:showItemInFolder', fullPath),

  // Downloads
  startDownload: (url, filename) => ipcRenderer.invoke('download:start', url, filename),
  cancelDownload: (downloadId) => ipcRenderer.invoke('download:cancel', downloadId),
  pauseDownload: (downloadId) => ipcRenderer.invoke('download:pause', downloadId),
  resumeDownload: (downloadId) => ipcRenderer.invoke('download:resume', downloadId),
  getAllDownloads: () => ipcRenderer.invoke('download:getAll'),

  // Event listeners
  on: (channel, callback) => {
    const validChannels = [
      'new-tab',
      'close-tab',
      'reload-page',
      'force-reload-page',
      'zoom-in',
      'zoom-out',
      'zoom-reset',
      'navigate-back',
      'navigate-forward',
      'navigate-home',
      'bookmark-page',
      'show-bookmarks',
      'show-downloads',
      'show-history',
      'show-settings',
      'toggle-neurox',
      'show-customize',
      'show-task-manager',
      'show-about',
      'find-in-page',
      'download:started',
      'download:progress',
      'download:completed',
      'download:cancelled',
      'download:paused',
      'download:resumed'
    ];

    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, (event, ...args) => callback(...args));
    }
  },

  // Remove event listener
  removeListener: (channel, callback) => {
    ipcRenderer.removeListener(channel, callback);
  }
});

// Expose vOrbit API
contextBridge.exposeInMainWorld('vOrbit', {
  version: '0.1.0',
  company: 'Viswakarma Industries',
  poweredBy: 'Vishwakarma Express',
  ai: 'NeuroX AI'
});

console.log('Preload script loaded');
