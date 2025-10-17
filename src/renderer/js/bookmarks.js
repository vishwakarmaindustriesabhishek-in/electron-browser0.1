/**
 * Bookmarks Manager
 * Handles bookmark storage and management
 */

class BookmarksManager {
  constructor() {
    this.bookmarks = [];
    this.storageKey = 'vOrbit_bookmarks';
    this.init();
  }

  /**
   * Initialize bookmarks manager
   */
  async init() {
    console.log('Initializing Bookmarks Manager...');
    await this.loadBookmarks();
    console.log('Bookmarks Manager initialized');
  }

  /**
   * Load bookmarks from storage
   */
  async loadBookmarks() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.bookmarks = JSON.parse(stored);
        console.log(`Loaded ${this.bookmarks.length} bookmarks`);
      } else {
        // Initialize with default bookmarks
        this.bookmarks = [
          {
            id: Date.now(),
            title: 'vOrbit Home',
            url: 'vorbit://home',
            folder: 'all',
            favicon: '🏠',
            dateAdded: new Date().toISOString()
          }
        ];
        await this.saveBookmarks();
      }
    } catch (error) {
      console.error('Error loading bookmarks:', error);
      this.bookmarks = [];
    }
  }

  /**
   * Save bookmarks to storage
   */
  async saveBookmarks() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.bookmarks));
      console.log('Bookmarks saved');
      return true;
    } catch (error) {
      console.error('Error saving bookmarks:', error);
      return false;
    }
  }

  /**
   * Add a bookmark
   */
  async addBookmark(title, url, folder = 'all', favicon = null) {
    const bookmark = {
      id: Date.now(),
      title: title || url,
      url,
      folder,
      favicon: favicon || this.getFaviconForUrl(url),
      dateAdded: new Date().toISOString()
    };

    this.bookmarks.push(bookmark);
    await this.saveBookmarks();
    
    console.log('Bookmark added:', bookmark);
    return bookmark;
  }

  /**
   * Remove a bookmark
   */
  async removeBookmark(id) {
    const index = this.bookmarks.findIndex(b => b.id === id);
    if (index !== -1) {
      const removed = this.bookmarks.splice(index, 1)[0];
      await this.saveBookmarks();
      console.log('Bookmark removed:', removed);
      return true;
    }
    return false;
  }

  /**
   * Update a bookmark
   */
  async updateBookmark(id, updates) {
    const bookmark = this.bookmarks.find(b => b.id === id);
    if (bookmark) {
      Object.assign(bookmark, updates);
      await this.saveBookmarks();
      console.log('Bookmark updated:', bookmark);
      return bookmark;
    }
    return null;
  }

  /**
   * Get all bookmarks
   */
  getAllBookmarks() {
    return this.bookmarks;
  }

  /**
   * Get bookmarks by folder
   */
  getBookmarksByFolder(folder) {
    if (folder === 'all') {
      return this.bookmarks;
    }
    return this.bookmarks.filter(b => b.folder === folder);
  }

  /**
   * Search bookmarks
   */
  searchBookmarks(query) {
    const lowerQuery = query.toLowerCase();
    return this.bookmarks.filter(b => 
      b.title.toLowerCase().includes(lowerQuery) ||
      b.url.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Check if URL is bookmarked
   */
  isBookmarked(url) {
    return this.bookmarks.some(b => b.url === url);
  }

  /**
   * Get bookmark by URL
   */
  getBookmarkByUrl(url) {
    return this.bookmarks.find(b => b.url === url);
  }

  /**
   * Get favicon for URL
   */
  getFaviconForUrl(url) {
    if (url.startsWith('vorbit://')) {
      const iconMap = {
        'vorbit://home': '🏠',
        'vorbit://settings': '⚙️',
        'vorbit://bookmarks': '⭐',
        'vorbit://history': '🕐',
        'vorbit://downloads': '📥',
        'vorbit://neurox': '🤖',
        'vorbit://about': 'ℹ️'
      };
      return iconMap[url] || '📄';
    }
    return '🌐';
  }

  /**
   * Export bookmarks
   */
  exportBookmarks() {
    const data = JSON.stringify(this.bookmarks, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `vOrbit-bookmarks-${Date.now()}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    console.log('Bookmarks exported');
  }

  /**
   * Import bookmarks
   */
  async importBookmarks(file) {
    try {
      const text = await file.text();
      const imported = JSON.parse(text);
      
      if (Array.isArray(imported)) {
        this.bookmarks = [...this.bookmarks, ...imported];
        await this.saveBookmarks();
        console.log(`Imported ${imported.length} bookmarks`);
        return true;
      }
    } catch (error) {
      console.error('Error importing bookmarks:', error);
    }
    return false;
  }

  /**
   * Get folders
   */
  getFolders() {
    const folders = new Set(this.bookmarks.map(b => b.folder));
    return ['all', ...Array.from(folders).filter(f => f !== 'all')];
  }
}

// Initialize bookmarks manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.bookmarksManager = new BookmarksManager();
});
