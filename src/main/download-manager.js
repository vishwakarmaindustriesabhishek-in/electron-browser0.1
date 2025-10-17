/**
 * Download Manager
 * Handles file downloads
 */

const { ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

class DownloadManager {
  constructor() {
    this.downloads = new Map();
  }

  /**
   * Initialize download manager
   */
  initialize() {
    console.log('Initializing download manager...');

    ipcMain.handle('download:start', this.handleDownload.bind(this));
    ipcMain.handle('download:cancel', this.cancelDownload.bind(this));
    ipcMain.handle('download:pause', this.pauseDownload.bind(this));
    ipcMain.handle('download:resume', this.resumeDownload.bind(this));
    ipcMain.handle('download:getAll', this.getAllDownloads.bind(this));

    console.log('Download manager initialized');
  }

  /**
   * Handle download request
   */
  async handleDownload(event, url, filename) {
    const downloadId = Date.now().toString();
    
    const download = {
      id: downloadId,
      url,
      filename,
      status: 'downloading',
      progress: 0,
      startTime: Date.now()
    };

    this.downloads.set(downloadId, download);

    // Send download started event
    event.sender.send('download:started', download);

    return { success: true, downloadId };
  }

  /**
   * Cancel download
   */
  cancelDownload(event, downloadId) {
    const download = this.downloads.get(downloadId);
    if (download) {
      download.status = 'cancelled';
      event.sender.send('download:cancelled', downloadId);
    }
  }

  /**
   * Pause download
   */
  pauseDownload(event, downloadId) {
    const download = this.downloads.get(downloadId);
    if (download) {
      download.status = 'paused';
      event.sender.send('download:paused', downloadId);
    }
  }

  /**
   * Resume download
   */
  resumeDownload(event, downloadId) {
    const download = this.downloads.get(downloadId);
    if (download) {
      download.status = 'downloading';
      event.sender.send('download:resumed', downloadId);
    }
  }

  /**
   * Get all downloads
   */
  getAllDownloads() {
    return Array.from(this.downloads.values());
  }
}

module.exports = new DownloadManager();
