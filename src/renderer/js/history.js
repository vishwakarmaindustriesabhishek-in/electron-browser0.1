/**
 * History Manager
 * Handles browsing history tracking and storage
 */

class HistoryManager {
  constructor() {
    this.history = [];
    this.storageKey = 'vOrbit_history';
    this.maxHistoryItems = 10000;
    this.init();
  }

  /**
   * Initialize history manager
   */
  async init() {
    console.log('Initializing History Manager...');
    await this.loadHistory();
    console.log('History Manager initialized');
  }

  /**
   * Load history from storage
   */
  async loadHistory() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.history = JSON.parse(stored);
        console.log(`Loaded ${this.history.length} history items`);
      }
    } catch (error) {
      console.error('Error loading history:', error);
      this.history = [];
    }
  }

  /**
   * Save history to storage
   */
  async saveHistory() {
    try {
      // Keep only the most recent items
      if (this.history.length > this.maxHistoryItems) {
        this.history = this.history.slice(-this.maxHistoryItems);
      }
      
      localStorage.setItem(this.storageKey, JSON.stringify(this.history));
      return true;
    } catch (error) {
      console.error('Error saving history:', error);
      return false;
    }
  }

  /**
   * Add a history entry
   */
  async addHistoryEntry(url, title) {
    // Don't track in incognito mode
    if (window.browser && window.browser.isIncognito) {
      return;
    }

    // Don't track vorbit:// pages except home
    if (url.startsWith('vorbit://') && url !== 'vorbit://home') {
      return;
    }

    const entry = {
      id: Date.now(),
      url,
      title: title || url,
      timestamp: new Date().toISOString(),
      visitCount: 1
    };

    // Check if URL already exists in recent history
    const existingIndex = this.history.findIndex(h => h.url === url);
    if (existingIndex !== -1) {
      // Update existing entry
      this.history[existingIndex].timestamp = entry.timestamp;
      this.history[existingIndex].visitCount++;
      this.history[existingIndex].title = title || this.history[existingIndex].title;
    } else {
      // Add new entry
      this.history.push(entry);
    }

    await this.saveHistory();
    console.log('History entry added:', entry);
  }

  /**
   * Remove a history entry
   */
  async removeHistoryEntry(id) {
    const index = this.history.findIndex(h => h.id === id);
    if (index !== -1) {
      this.history.splice(index, 1);
      await this.saveHistory();
      console.log('History entry removed');
      return true;
    }
    return false;
  }

  /**
   * Clear all history
   */
  async clearHistory() {
    this.history = [];
    await this.saveHistory();
    console.log('History cleared');
    return true;
  }

  /**
   * Clear history by time range
   */
  async clearHistoryByRange(range) {
    const now = new Date();
    let cutoffDate;

    switch (range) {
      case 'hour':
        cutoffDate = new Date(now - 60 * 60 * 1000);
        break;
      case 'day':
        cutoffDate = new Date(now - 24 * 60 * 60 * 1000);
        break;
      case 'week':
        cutoffDate = new Date(now - 7 * 24 * 60 * 60 * 1000);
        break;
      case 'month':
        cutoffDate = new Date(now - 30 * 24 * 60 * 60 * 1000);
        break;
      default:
        return this.clearHistory();
    }

    this.history = this.history.filter(h => new Date(h.timestamp) < cutoffDate);
    await this.saveHistory();
    console.log(`History cleared for range: ${range}`);
    return true;
  }

  /**
   * Get all history
   */
  getAllHistory() {
    return this.history.sort((a, b) => 
      new Date(b.timestamp) - new Date(a.timestamp)
    );
  }

  /**
   * Get history by date range
   */
  getHistoryByDateRange(startDate, endDate) {
    return this.history.filter(h => {
      const date = new Date(h.timestamp);
      return date >= startDate && date <= endDate;
    }).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  /**
   * Get history grouped by date
   */
  getHistoryGroupedByDate() {
    const grouped = {
      today: [],
      yesterday: [],
      thisWeek: [],
      thisMonth: [],
      older: []
    };

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today - 24 * 60 * 60 * 1000);
    const weekAgo = new Date(today - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today - 30 * 24 * 60 * 60 * 1000);

    this.history.forEach(entry => {
      const entryDate = new Date(entry.timestamp);
      
      if (entryDate >= today) {
        grouped.today.push(entry);
      } else if (entryDate >= yesterday) {
        grouped.yesterday.push(entry);
      } else if (entryDate >= weekAgo) {
        grouped.thisWeek.push(entry);
      } else if (entryDate >= monthAgo) {
        grouped.thisMonth.push(entry);
      } else {
        grouped.older.push(entry);
      }
    });

    // Sort each group
    Object.keys(grouped).forEach(key => {
      grouped[key].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    });

    return grouped;
  }

  /**
   * Search history
   */
  searchHistory(query) {
    const lowerQuery = query.toLowerCase();
    return this.history.filter(h =>
      h.title.toLowerCase().includes(lowerQuery) ||
      h.url.toLowerCase().includes(lowerQuery)
    ).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  /**
   * Get most visited sites
   */
  getMostVisited(limit = 10) {
    return this.history
      .sort((a, b) => b.visitCount - a.visitCount)
      .slice(0, limit);
  }

  /**
   * Get recent history
   */
  getRecentHistory(limit = 50) {
    return this.history
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, limit);
  }
}

// Initialize history manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.historyManager = new HistoryManager();
});
