/**
 * Tab Manager
 * Handles tab creation, switching, and management
 */

class TabManager {
  constructor() {
    this.tabs = [];
    this.activeTab = null;
    this.tabIdCounter = 0;
    this.init();
  }

  /**
   * Initialize tab manager
   */
  init() {
    console.log('Initializing Tab Manager...');

    this.tabsContainer = document.getElementById('tabsContainer');
    this.contentArea = document.getElementById('contentArea');
    this.newTabBtn = document.getElementById('newTabBtn');

    // New tab button
    if (this.newTabBtn) {
      this.newTabBtn.addEventListener('click', () => {
        this.createTab('vorbit://home');
      });
    }

    // Create initial tab
    const initialUrl = (window.browser && window.browser.isIncognito) 
      ? 'vorbit://incognito' 
      : 'vorbit://home';
    this.createTab(initialUrl);

    console.log('Tab Manager initialized');
  }

  /**
   * Create a new tab
   */
  createTab(url) {
    // Default URL based on incognito mode
    if (!url) {
      url = (window.browser && window.browser.isIncognito) 
        ? 'vorbit://incognito' 
        : 'vorbit://home';
    }
    const tabId = `tab-${this.tabIdCounter++}`;
    
    const tab = {
      id: tabId,
      url: url,
      title: 'New Tab',
      favicon: null,
      loading: false,
      pinned: false,
      muted: false
    };

    this.tabs.push(tab);

    // Create tab element
    const tabElement = this.createTabElement(tab);
    this.tabsContainer.appendChild(tabElement);

    // Create webview container
    const webviewContainer = this.createWebviewContainer(tab);
    this.contentArea.appendChild(webviewContainer);

    // Switch to new tab
    this.switchTab(tabId);

    return tab;
  }

  /**
   * Create tab DOM element
   */
  createTabElement(tab) {
    const tabElement = document.createElement('div');
    tabElement.className = 'tab';
    tabElement.dataset.tabId = tab.id;

    // Favicon
    const favicon = document.createElement('img');
    favicon.className = 'tab-favicon';
    favicon.src = '../icons/home_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg';
    favicon.alt = 'Tab';

    // Title
    const title = document.createElement('span');
    title.className = 'tab-title';
    title.textContent = tab.title;

    // Close button
    const closeBtn = document.createElement('button');
    closeBtn.className = 'tab-close';
    closeBtn.innerHTML = '<img src="../icons/close_24dp_1F1F1F_FILL0_wght400_GRAD0_opsz24.svg" alt="Close">';
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      this.closeTab(tab.id);
    });

    tabElement.appendChild(favicon);
    tabElement.appendChild(title);
    tabElement.appendChild(closeBtn);

    // Click to switch tab
    tabElement.addEventListener('click', () => {
      this.switchTab(tab.id);
    });

    // Right-click context menu
    tabElement.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      this.showTabContextMenu(tab.id, e.clientX, e.clientY);
    });

    return tabElement;
  }

  /**
   * Create webview container
   */
  createWebviewContainer(tab) {
    const container = document.createElement('div');
    container.className = 'webview-container';
    container.dataset.tabId = tab.id;

    // Create webview
    const webview = document.createElement('webview');
    webview.src = tab.url;
    webview.setAttribute('allowpopups', '');
    webview.setAttribute('useragent', 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36 vOrbit/0.1');

    // Webview event listeners
    webview.addEventListener('did-start-loading', () => {
      this.onTabStartLoading(tab.id);
      if (window.browser) {
        window.browser.showLoadingProgress();
      }
    });

    webview.addEventListener('did-stop-loading', () => {
      this.onTabStopLoading(tab.id);
      if (window.browser) {
        window.browser.hideLoadingProgress();
      }
    });

    webview.addEventListener('page-title-updated', (e) => {
      this.updateTabTitle(tab.id, e.title);
      // Update history with title
      if (window.historyManager && tab.url) {
        window.historyManager.addHistoryEntry(tab.url, e.title);
      }
    });

    webview.addEventListener('page-favicon-updated', (e) => {
      if (e.favicons && e.favicons.length > 0) {
        this.updateTabFavicon(tab.id, e.favicons[0]);
      }
    });

    webview.addEventListener('did-navigate', (e) => {
      this.updateTabUrl(tab.id, e.url);
      // Add to history
      if (window.historyManager) {
        window.historyManager.addHistoryEntry(e.url, tab.title);
      }
      // Update status
      if (window.browser) {
        window.browser.updateStatus(`Navigated to ${e.url}`);
      }
    });

    webview.addEventListener('did-navigate-in-page', (e) => {
      this.updateTabUrl(tab.id, e.url);
      // Add to history
      if (window.historyManager) {
        window.historyManager.addHistoryEntry(e.url, tab.title);
      }
    });

    container.appendChild(webview);
    tab.webview = webview;

    return container;
  }

  /**
   * Switch to a tab
   */
  switchTab(tabId) {
    // Update zoom display when switching tabs
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab && tab.webview && window.browser) {
      const zoomFactor = tab.webview.getZoomFactor();
      window.browser.updateZoomDisplay(zoomFactor);
    }
    // Deactivate all tabs
    document.querySelectorAll('.tab').forEach(el => {
      el.classList.remove('active');
    });

    document.querySelectorAll('.webview-container').forEach(el => {
      el.classList.remove('active');
    });

    // Activate selected tab
    const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
    const webviewContainer = document.querySelector(`.webview-container[data-tab-id="${tabId}"]`);

    if (tabElement && webviewContainer) {
      tabElement.classList.add('active');
      webviewContainer.classList.add('active');

      this.activeTab = this.tabs.find(t => t.id === tabId);

      // Update navigation controls
      if (window.navigationManager) {
        window.navigationManager.updateControls();
      }
    }
  }

  /**
   * Close a tab
   */
  closeTab(tabId) {
    const tabIndex = this.tabs.findIndex(t => t.id === tabId);
    if (tabIndex === -1) return;

    // Remove tab element
    const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
    if (tabElement) {
      tabElement.remove();
    }

    // Remove webview container
    const webviewContainer = document.querySelector(`.webview-container[data-tab-id="${tabId}"]`);
    if (webviewContainer) {
      webviewContainer.remove();
    }

    // Remove from tabs array
    this.tabs.splice(tabIndex, 1);

    // If this was the active tab, switch to another
    if (this.activeTab && this.activeTab.id === tabId) {
      if (this.tabs.length > 0) {
        const newActiveTab = this.tabs[Math.max(0, tabIndex - 1)];
        this.switchTab(newActiveTab.id);
      } else {
        // No tabs left, create a new one
        this.createTab('vorbit://home');
      }
    }
  }

  /**
   * Close current tab
   */
  closeCurrentTab() {
    if (this.activeTab) {
      this.closeTab(this.activeTab.id);
    }
  }

  /**
   * Update tab title
   */
  updateTabTitle(tabId, title) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.title = title;
      const titleElement = document.querySelector(`.tab[data-tab-id="${tabId}"] .tab-title`);
      if (titleElement) {
        titleElement.textContent = title;
      }
    }
  }

  /**
   * Update tab favicon
   */
  updateTabFavicon(tabId, faviconUrl) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.favicon = faviconUrl;
      const faviconElement = document.querySelector(`.tab[data-tab-id="${tabId}"] .tab-favicon`);
      if (faviconElement) {
        faviconElement.src = faviconUrl;
      }
    }
  }

  /**
   * Update tab URL
   */
  updateTabUrl(tabId, url) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.url = url;
      
      // Update address bar if this is the active tab
      if (this.activeTab && this.activeTab.id === tabId && window.navigationManager) {
        window.navigationManager.updateAddressBar(url);
      }
    }
  }

  /**
   * Tab start loading
   */
  onTabStartLoading(tabId) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.loading = true;
      // Could add loading indicator here
    }
  }

  /**
   * Tab stop loading
   */
  onTabStopLoading(tabId) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.loading = false;
      // Remove loading indicator
    }
  }

  /**
   * Pin/Unpin a tab
   */
  togglePinTab(tabId) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.pinned = !tab.pinned;
      const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
      if (tabElement) {
        if (tab.pinned) {
          tabElement.classList.add('pinned');
        } else {
          tabElement.classList.remove('pinned');
        }
      }
      console.log(`Tab ${tab.pinned ? 'pinned' : 'unpinned'}`);
    }
  }

  /**
   * Mute/Unmute a tab
   */
  toggleMuteTab(tabId) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      tab.muted = !tab.muted;
      const tabElement = document.querySelector(`.tab[data-tab-id="${tabId}"]`);
      const webview = tab.webview;
      
      if (webview) {
        webview.setAudioMuted(tab.muted);
      }
      
      if (tabElement) {
        if (tab.muted) {
          tabElement.classList.add('muted');
        } else {
          tabElement.classList.remove('muted');
        }
      }
      console.log(`Tab ${tab.muted ? 'muted' : 'unmuted'}`);
    }
  }

  /**
   * Duplicate a tab
   */
  duplicateTab(tabId) {
    const tab = this.tabs.find(t => t.id === tabId);
    if (tab) {
      const newTab = this.createTab(tab.url);
      console.log('Tab duplicated:', tab.url);
      return newTab;
    }
  }

  /**
   * Duplicate current tab
   */
  duplicateCurrentTab() {
    if (this.activeTab) {
      return this.duplicateTab(this.activeTab.id);
    }
  }

  /**
   * Get tab by ID
   */
  getTab(tabId) {
    return this.tabs.find(t => t.id === tabId);
  }

  /**
   * Get all tabs
   */
  getAllTabs() {
    return this.tabs;
  }

  /**
   * Show tab context menu
   */
  showTabContextMenu(tabId, x, y) {
    // Remove existing menu
    this.hideTabContextMenu();

    const tab = this.getTab(tabId);
    if (!tab) return;

    const menu = document.createElement('div');
    menu.className = 'tab-context-menu';
    menu.id = 'tabContextMenu';
    menu.style.position = 'fixed';
    menu.style.left = `${x}px`;
    menu.style.top = `${y}px`;
    menu.style.zIndex = '10000';

    const menuItems = [
      { label: 'Reload', action: () => this.reloadTab(tabId) },
      { label: 'Duplicate', action: () => this.duplicateTab(tabId) },
      { label: tab.pinned ? 'Unpin' : 'Pin', action: () => this.togglePinTab(tabId) },
      { label: tab.muted ? 'Unmute' : 'Mute', action: () => this.toggleMuteTab(tabId) },
      { separator: true },
      { label: 'Close', action: () => this.closeTab(tabId) },
      { label: 'Close Other Tabs', action: () => this.closeOtherTabs(tabId) },
      { label: 'Close Tabs to the Right', action: () => this.closeTabsToRight(tabId) }
    ];

    menuItems.forEach(item => {
      if (item.separator) {
        const separator = document.createElement('div');
        separator.className = 'context-menu-separator';
        menu.appendChild(separator);
      } else {
        const menuItem = document.createElement('div');
        menuItem.className = 'context-menu-item';
        menuItem.textContent = item.label;
        menuItem.addEventListener('click', () => {
          item.action();
          this.hideTabContextMenu();
        });
        menu.appendChild(menuItem);
      }
    });

    document.body.appendChild(menu);

    // Close menu on click outside
    setTimeout(() => {
      document.addEventListener('click', () => this.hideTabContextMenu(), { once: true });
    }, 0);
  }

  /**
   * Hide tab context menu
   */
  hideTabContextMenu() {
    const menu = document.getElementById('tabContextMenu');
    if (menu) {
      menu.remove();
    }
  }

  /**
   * Reload a tab
   */
  reloadTab(tabId) {
    const tab = this.getTab(tabId);
    if (tab && tab.webview) {
      tab.webview.reload();
    }
  }

  /**
   * Close other tabs
   */
  closeOtherTabs(tabId) {
    const tabsToClose = this.tabs.filter(t => t.id !== tabId && !t.pinned);
    tabsToClose.forEach(tab => this.closeTab(tab.id));
  }

  /**
   * Close tabs to the right
   */
  closeTabsToRight(tabId) {
    const tabIndex = this.tabs.findIndex(t => t.id === tabId);
    if (tabIndex === -1) return;

    const tabsToClose = this.tabs.slice(tabIndex + 1).filter(t => !t.pinned);
    tabsToClose.forEach(tab => this.closeTab(tab.id));
  }
}

// Initialize tab manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.tabManager = new TabManager();
});
