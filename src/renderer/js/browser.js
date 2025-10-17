/**
 * Browser Main Logic
 * Handles core browser functionality
 */

class Browser {
  constructor() {
    this.initialized = false;
    this.currentTheme = 'dark';
    this.isIncognito = false;
    this.checkIncognitoMode();
  }

  /**
   * Check if running in incognito mode
   */
  checkIncognitoMode() {
    // Check if window was marked as incognito
    const urlParams = new URLSearchParams(window.location.search);
    this.isIncognito = urlParams.get('incognito') === 'true';
    
    if (this.isIncognito) {
      this.applyIncognitoMode();
    }
  }

  /**
   * Apply incognito mode styling and behavior
   */
  applyIncognitoMode() {
    document.body.classList.add('incognito-mode');
    document.title = 'vOrbit - Private Browsing';
    
    // Update theme for incognito
    document.documentElement.style.setProperty('--bg-primary', '#0d0d0d');
    document.documentElement.style.setProperty('--bg-secondary', '#1a1a1a');
    document.documentElement.style.setProperty('--bg-tertiary', '#2a2a2a');
    
    console.log('Incognito mode enabled');
  }

  /**
   * Initialize the browser
   */
  async init() {
    if (this.initialized) return;

    console.log('Initializing vOrbit Browser...');
    
    // Check if vOrbit API is available
    if (window.vOrbit) {
      console.log(`Version: ${window.vOrbit.version}`);
      console.log(`Company: ${window.vOrbit.company}`);
      console.log(`Powered by: ${window.vOrbit.poweredBy}`);
      console.log(`AI: ${window.vOrbit.ai}`);
    } else {
      console.warn('vOrbit API not available - running in fallback mode');
    }

    // Initialize UI elements
    this.loadingProgress = document.getElementById('loadingProgress');
    this.statusText = document.getElementById('statusText');
    this.zoomLevel = document.getElementById('zoomLevel');

    // Initialize window controls
    this.initWindowControls();

    // Initialize toolbar buttons
    this.initToolbarButtons();

    // Initialize menu listeners
    this.initMenuListeners();

    // Load saved settings
    await this.loadSettings();

    this.initialized = true;
    console.log('vOrbit Browser initialized');
  }

  /**
   * Initialize window control buttons
   */
  initWindowControls() {
    const minimizeBtn = document.getElementById('minimizeBtn');
    const maximizeBtn = document.getElementById('maximizeBtn');
    const closeBtn = document.getElementById('closeBtn');

    if (minimizeBtn) {
      minimizeBtn.addEventListener('click', () => {
        window.electronAPI.minimizeWindow();
      });
    }

    if (maximizeBtn) {
      maximizeBtn.addEventListener('click', () => {
        window.electronAPI.maximizeWindow();
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        window.electronAPI.closeWindow();
      });
    }
  }

  /**
   * Initialize menu event listeners
   */
  initMenuListeners() {
    // New tab
    window.electronAPI.on('new-tab', () => {
      if (window.tabManager) {
        window.tabManager.createTab('vorbit://home');
      }
    });

    // Close tab
    window.electronAPI.on('close-tab', () => {
      if (window.tabManager) {
        window.tabManager.closeCurrentTab();
      }
    });

    // Reload page
    window.electronAPI.on('reload-page', () => {
      if (window.navigationManager) {
        window.navigationManager.reload();
      }
    });

    // Force reload
    window.electronAPI.on('force-reload-page', () => {
      if (window.navigationManager) {
        window.navigationManager.reload(true);
      }
    });

    // Zoom controls
    window.electronAPI.on('zoom-in', () => {
      this.zoomIn();
    });

    window.electronAPI.on('zoom-out', () => {
      this.zoomOut();
    });

    window.electronAPI.on('zoom-reset', () => {
      this.zoomReset();
    });

    // Navigation
    window.electronAPI.on('navigate-back', () => {
      if (window.navigationManager) {
        window.navigationManager.goBack();
      }
    });

    window.electronAPI.on('navigate-forward', () => {
      if (window.navigationManager) {
        window.navigationManager.goForward();
      }
    });

    window.electronAPI.on('navigate-home', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://home');
      }
    });

    // Bookmarks
    window.electronAPI.on('bookmark-page', () => {
      this.bookmarkCurrentPage();
    });

    window.electronAPI.on('show-bookmarks', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://bookmarks');
      }
    });

    // Tools
    window.electronAPI.on('show-downloads', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://downloads');
      }
    });

    window.electronAPI.on('show-history', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://history');
      }
    });

    window.electronAPI.on('show-settings', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://settings');
      }
    });

    window.electronAPI.on('toggle-neurox', () => {
      if (window.neuroxAI) {
        window.neuroxAI.toggleSidebar();
      }
    });

    window.electronAPI.on('show-customize', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://customize');
      }
    });

    window.electronAPI.on('show-task-manager', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://task-manager');
      }
    });

    window.electronAPI.on('show-about', () => {
      if (window.navigationManager) {
        window.navigationManager.navigateTo('vorbit://about');
      }
    });
  }

  /**
   * Load saved settings
   */
  async loadSettings() {
    try {
      const userDataPath = await window.electronAPI.getAppPath('userData');
      const settingsPath = `${userDataPath}/data/app-settings.json`;
      
      const result = await window.electronAPI.readFile(settingsPath);
      
      if (result.success) {
        const settings = JSON.parse(result.data);
        this.applySettings(settings);
      }
    } catch (error) {
      console.log('No saved settings found, using defaults');
    }
  }

  /**
   * Apply settings
   */
  applySettings(settings) {
    if (settings.theme) {
      this.currentTheme = settings.theme;
      // Apply theme (will be implemented in themes.js)
    }
  }

  /**
   * Zoom in
   */
  zoomIn() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        const currentZoom = webview.getZoomFactor();
        const newZoom = Math.min(currentZoom + 0.1, 3.0); // Max 300%
        webview.setZoomFactor(newZoom);
        this.updateZoomDisplay(newZoom);
        console.log(`Zoom in: ${Math.round(newZoom * 100)}%`);
      }
    }
  }

  /**
   * Zoom out
   */
  zoomOut() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        const currentZoom = webview.getZoomFactor();
        const newZoom = Math.max(currentZoom - 0.1, 0.25); // Min 25%
        webview.setZoomFactor(newZoom);
        this.updateZoomDisplay(newZoom);
        console.log(`Zoom out: ${Math.round(newZoom * 100)}%`);
      }
    }
  }

  /**
   * Reset zoom
   */
  zoomReset() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        webview.setZoomFactor(1.0);
        this.updateZoomDisplay(1.0);
        console.log('Zoom reset: 100%');
      }
    }
  }

  /**
   * Update zoom display in status bar
   */
  updateZoomDisplay(zoomFactor) {
    if (this.zoomLevel) {
      this.zoomLevel.textContent = `${Math.round(zoomFactor * 100)}%`;
    }
  }

  /**
   * Show loading progress
   */
  showLoadingProgress() {
    if (this.loadingProgress) {
      this.loadingProgress.classList.remove('hidden');
    }
  }

  /**
   * Hide loading progress
   */
  hideLoadingProgress() {
    if (this.loadingProgress) {
      this.loadingProgress.classList.add('hidden');
    }
  }

  /**
   * Update status text
   */
  updateStatus(text) {
    if (this.statusText) {
      this.statusText.textContent = text;
    }
  }

  /**
   * Bookmark current page
   */
  bookmarkCurrentPage() {
    if (window.tabManager && window.tabManager.activeTab) {
      const tab = window.tabManager.activeTab;
      console.log('Bookmarking:', tab.url);
      // Will be implemented in bookmarks.js
    }
  }
}

// Initialize browser when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.browser = new Browser();
  window.browser.init();
});
