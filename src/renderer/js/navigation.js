/**
 * Navigation Manager
 * Handles browser navigation controls
 */

class NavigationManager {
  constructor() {
    this.init();
  }

  /**
   * Initialize navigation manager
   */
  init() {
    console.log('Initializing Navigation Manager...');

    this.backBtn = document.getElementById('backBtn');
    this.forwardBtn = document.getElementById('forwardBtn');
    this.refreshBtn = document.getElementById('refreshBtn');
    this.homeBtn = document.getElementById('homeBtn');
    this.urlInput = document.getElementById('urlInput');
    this.bookmarkBtn = document.getElementById('bookmarkBtn');
    this.securityIndicator = document.getElementById('securityIndicator');

    this.setupEventListeners();

    console.log('Navigation Manager initialized');
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Back button
    if (this.backBtn) {
      this.backBtn.addEventListener('click', () => {
        this.goBack();
      });
    }

    // Forward button
    if (this.forwardBtn) {
      this.forwardBtn.addEventListener('click', () => {
        this.goForward();
      });
    }

    // Refresh button
    if (this.refreshBtn) {
      this.refreshBtn.addEventListener('click', () => {
        this.reload();
      });
    }

    // Home button
    if (this.homeBtn) {
      this.homeBtn.addEventListener('click', () => {
        this.navigateTo('vorbit://home');
      });
    }

    // URL input
    if (this.urlInput) {
      this.urlInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.navigateToUrl(this.urlInput.value);
          this.hideSuggestions();
        }
      });

      this.urlInput.addEventListener('focus', () => {
        this.urlInput.select();
      });

      // Smart autocomplete
      this.urlInput.addEventListener('input', (e) => {
        this.showSuggestions(e.target.value);
      });

      this.urlInput.addEventListener('blur', () => {
        // Delay to allow click on suggestion
        setTimeout(() => this.hideSuggestions(), 200);
      });
    }

    // Bookmark button
    if (this.bookmarkBtn) {
      this.bookmarkBtn.addEventListener('click', () => {
        this.toggleBookmark();
      });
    }
  }

  /**
   * Navigate to URL
   */
  navigateToUrl(input) {
    if (!input) return;

    let url = input.trim();

    // Check if it's a vorbit:// URL
    if (url.startsWith('vorbit://')) {
      this.navigateTo(url);
      return;
    }

    // Check if it's a valid URL
    if (this.isValidUrl(url)) {
      // Add https:// if no protocol specified
      if (!url.match(/^https?:\/\//)) {
        url = 'https://' + url;
      }
      this.navigateTo(url);
    } else {
      // Treat as search query - use configured search engine
      const searchUrl = window.settingsManager 
        ? window.settingsManager.getSearchEngineUrl(url)
        : `https://www.google.com/search?q=${encodeURIComponent(url)}`;
      this.navigateTo(searchUrl);
    }
  }

  /**
   * Navigate to specific URL
   */
  navigateTo(url) {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        webview.src = url;
        this.updateAddressBar(url);
      }
    }
  }

  /**
   * Go back
   */
  goBack() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview && webview.canGoBack()) {
        webview.goBack();
      }
    }
  }

  /**
   * Go forward
   */
  goForward() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview && webview.canGoForward()) {
        webview.goForward();
      }
    }
  }

  /**
   * Reload page
   */
  reload(ignoreCache = false) {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        if (ignoreCache) {
          webview.reloadIgnoringCache();
        } else {
          webview.reload();
        }
      }
    }
  }

  /**
   * Update navigation controls
   */
  updateControls() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      
      if (webview) {
        // Update back/forward buttons
        if (this.backBtn) {
          this.backBtn.disabled = !webview.canGoBack();
        }
        
        if (this.forwardBtn) {
          this.forwardBtn.disabled = !webview.canGoForward();
        }

        // Update address bar
        this.updateAddressBar(window.tabManager.activeTab.url);
      }
    }
  }

  /**
   * Update address bar
   */
  updateAddressBar(url) {
    if (this.urlInput) {
      this.urlInput.value = url;
    }

    // Update security indicator
    this.updateSecurityIndicator(url);
    
    // Update bookmark button state
    if (this.bookmarkBtn && window.bookmarksManager) {
      const isBookmarked = window.bookmarksManager.isBookmarked(url);
      if (isBookmarked) {
        this.bookmarkBtn.classList.add('bookmarked');
      } else {
        this.bookmarkBtn.classList.remove('bookmarked');
      }
    }
  }

  /**
   * Update security indicator
   */
  updateSecurityIndicator(url) {
    if (!this.securityIndicator) return;

    this.securityIndicator.classList.remove('secure', 'insecure');

    if (url.startsWith('https://')) {
      this.securityIndicator.classList.add('secure');
      this.securityIndicator.title = 'Secure connection';
    } else if (url.startsWith('http://')) {
      this.securityIndicator.classList.add('insecure');
      this.securityIndicator.title = 'Not secure';
    } else if (url.startsWith('vorbit://')) {
      this.securityIndicator.classList.add('secure');
      this.securityIndicator.title = 'vOrbit internal page';
    }
  }

  /**
   * Toggle bookmark
   */
  async toggleBookmark() {
    if (window.tabManager && window.tabManager.activeTab && window.bookmarksManager) {
      const tab = window.tabManager.activeTab;
      
      const isBookmarked = window.bookmarksManager.isBookmarked(tab.url);
      
      if (isBookmarked) {
        // Remove bookmark
        const bookmark = window.bookmarksManager.getBookmarkByUrl(tab.url);
        if (bookmark) {
          await window.bookmarksManager.removeBookmark(bookmark.id);
          if (this.bookmarkBtn) {
            this.bookmarkBtn.classList.remove('bookmarked');
          }
          console.log('Bookmark removed');
        }
      } else {
        // Add bookmark
        await window.bookmarksManager.addBookmark(tab.title, tab.url);
        if (this.bookmarkBtn) {
          this.bookmarkBtn.classList.add('bookmarked');
        }
        console.log('Bookmark added');
      }
    }
  }

  /**
   * Check if string is a valid URL
   */
  isValidUrl(string) {
    // Check for domain pattern
    const domainPattern = /^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/i;
    
    // Check for localhost
    if (string.startsWith('localhost')) return true;
    
    // Check for IP address
    if (/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(string)) return true;
    
    // Check for domain
    return domainPattern.test(string.split('/')[0]);
  }

  /**
   * Show smart suggestions
   */
  showSuggestions(query) {
    if (!query || query.length < 2) {
      this.hideSuggestions();
      return;
    }

    const suggestions = this.getSuggestions(query);
    
    if (suggestions.length === 0) {
      this.hideSuggestions();
      return;
    }

    this.renderSuggestions(suggestions);
  }

  /**
   * Get suggestions from bookmarks and history
   */
  getSuggestions(query) {
    const suggestions = [];
    const lowerQuery = query.toLowerCase();

    // Get from bookmarks
    if (window.bookmarksManager) {
      const bookmarks = window.bookmarksManager.searchBookmarks(query);
      bookmarks.slice(0, 5).forEach(bookmark => {
        suggestions.push({
          type: 'bookmark',
          title: bookmark.title,
          url: bookmark.url,
          icon: '⭐'
        });
      });
    }

    // Get from history
    if (window.historyManager) {
      const history = window.historyManager.searchHistory(query);
      history.slice(0, 5).forEach(item => {
        // Avoid duplicates
        if (!suggestions.find(s => s.url === item.url)) {
          suggestions.push({
            type: 'history',
            title: item.title,
            url: item.url,
            icon: '🕐'
          });
        }
      });
    }

    return suggestions.slice(0, 8); // Max 8 suggestions
  }

  /**
   * Render suggestions dropdown
   */
  renderSuggestions(suggestions) {
    // Remove existing dropdown
    this.hideSuggestions();

    const dropdown = document.createElement('div');
    dropdown.className = 'suggestions-dropdown';
    dropdown.id = 'suggestionsDropdown';

    suggestions.forEach(suggestion => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.innerHTML = `
        <span class="suggestion-icon">${suggestion.icon}</span>
        <div style="flex: 1;">
          <div class="suggestion-text">${this.highlightMatch(suggestion.title, this.urlInput.value)}</div>
          <div class="suggestion-url">${suggestion.url}</div>
        </div>
      `;
      
      item.addEventListener('click', () => {
        this.navigateTo(suggestion.url);
        this.urlInput.value = suggestion.url;
        this.hideSuggestions();
      });

      dropdown.appendChild(item);
    });

    // Position dropdown below address bar
    const addressBar = this.urlInput.closest('.address-bar-container');
    if (addressBar) {
      addressBar.style.position = 'relative';
      addressBar.appendChild(dropdown);
    }
  }

  /**
   * Hide suggestions dropdown
   */
  hideSuggestions() {
    const dropdown = document.getElementById('suggestionsDropdown');
    if (dropdown) {
      dropdown.remove();
    }
  }

  /**
   * Highlight matching text
   */
  highlightMatch(text, query) {
    if (!query) return text;
    
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, '<strong>$1</strong>');
  }
}

// Initialize navigation manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.navigationManager = new NavigationManager();
});
