/**
 * Find in Page
 * Handles find-in-page functionality
 */

class FindInPage {
  constructor() {
    this.findBar = document.getElementById('findBar');
    this.findInput = document.getElementById('findInput');
    this.findResults = document.getElementById('findResults');
    this.findPrevBtn = document.getElementById('findPrevBtn');
    this.findNextBtn = document.getElementById('findNextBtn');
    this.closeFindBtn = document.getElementById('closeFindBtn');
    
    this.currentIndex = 0;
    this.totalMatches = 0;
    
    this.setupEventListeners();
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Find input
    if (this.findInput) {
      this.findInput.addEventListener('input', () => {
        this.find(this.findInput.value);
      });

      this.findInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          if (e.shiftKey) {
            this.findPrevious();
          } else {
            this.findNext();
          }
        }
      });
    }

    // Previous button
    if (this.findPrevBtn) {
      this.findPrevBtn.addEventListener('click', () => {
        this.findPrevious();
      });
    }

    // Next button
    if (this.findNextBtn) {
      this.findNextBtn.addEventListener('click', () => {
        this.findNext();
      });
    }

    // Close button
    if (this.closeFindBtn) {
      this.closeFindBtn.addEventListener('click', () => {
        this.close();
      });
    }

    // Keyboard shortcut (Ctrl/Cmd + F)
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        this.show();
      }
      if (e.key === 'Escape' && !this.findBar.classList.contains('hidden')) {
        this.close();
      }
    });
  }

  /**
   * Show find bar
   */
  show() {
    this.findBar.classList.remove('hidden');
    this.findInput.focus();
    this.findInput.select();
  }

  /**
   * Close find bar
   */
  close() {
    this.findBar.classList.add('hidden');
    this.stopFind();
  }

  /**
   * Find text
   */
  find(text) {
    if (!text) {
      this.stopFind();
      return;
    }

    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        webview.findInPage(text);
      }
    }
  }

  /**
   * Find next
   */
  findNext() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        webview.findInPage(this.findInput.value, { forward: true });
      }
    }
  }

  /**
   * Find previous
   */
  findPrevious() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        webview.findInPage(this.findInput.value, { forward: false });
      }
    }
  }

  /**
   * Stop finding
   */
  stopFind() {
    if (window.tabManager && window.tabManager.activeTab) {
      const webview = window.tabManager.activeTab.webview;
      if (webview) {
        webview.stopFindInPage('clearSelection');
      }
    }
    this.updateResults(0, 0);
  }

  /**
   * Update results display
   */
  updateResults(activeMatchOrdinal, matches) {
    this.currentIndex = activeMatchOrdinal;
    this.totalMatches = matches;
    
    if (this.findResults) {
      if (matches > 0) {
        this.findResults.textContent = `${activeMatchOrdinal}/${matches}`;
      } else {
        this.findResults.textContent = '0/0';
      }
    }
  }
}

// Initialize find-in-page when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.findInPage = new FindInPage();
});
