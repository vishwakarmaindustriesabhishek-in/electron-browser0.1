/**
 * Settings Manager
 * Handles application settings persistence
 */

class SettingsManager {
  constructor() {
    this.settings = {};
    this.storageKey = 'vOrbit_settings';
    this.defaults = {
      // General
      startupBehavior: 'home',
      homepage: 'vorbit://home',
      showQuickLinks: true,
      showSearchBar: true,
      
      // Appearance
      theme: 'dark',
      accentColor: '#4a9eff',
      fontSize: 14,
      fontFamily: 'system',
      compactMode: false,
      showBookmarksBar: false,
      
      // Privacy
      doNotTrack: true,
      blockThirdPartyCookies: false,
      safeBrowsing: true,
      httpsOnly: false,
      
      // Search
      searchEngine: 'google',
      searchSuggestions: true,
      
      // Downloads
      downloadPath: '',
      askDownloadLocation: false,
      
      // Advanced
      hardwareAcceleration: true,
      memorySaver: false,
      devTools: true,
      
      // AI
      neuroxEnabled: true,
      neuroxAutoSummarize: false,
      neuroxResponseStyle: 'conversational',
      neuroxSaveConversations: true,
      neuroxLocalProcessing: false
    };
    
    this.init();
  }

  /**
   * Initialize settings manager
   */
  async init() {
    console.log('Initializing Settings Manager...');
    await this.loadSettings();
    this.applySettings();
    console.log('Settings Manager initialized');
  }

  /**
   * Load settings from storage
   */
  async loadSettings() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        const parsed = JSON.parse(stored);
        this.settings = { ...this.defaults, ...parsed };
        console.log('Settings loaded');
      } else {
        this.settings = { ...this.defaults };
        await this.saveSettings();
      }
    } catch (error) {
      console.error('Error loading settings:', error);
      this.settings = { ...this.defaults };
    }
  }

  /**
   * Save settings to storage
   */
  async saveSettings() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.settings));
      console.log('Settings saved');
      return true;
    } catch (error) {
      console.error('Error saving settings:', error);
      return false;
    }
  }

  /**
   * Get a setting value
   */
  get(key) {
    return this.settings[key] !== undefined ? this.settings[key] : this.defaults[key];
  }

  /**
   * Set a setting value
   */
  async set(key, value) {
    this.settings[key] = value;
    await this.saveSettings();
    this.applySetting(key, value);
    console.log(`Setting updated: ${key} = ${value}`);
    return true;
  }

  /**
   * Get all settings
   */
  getAll() {
    return { ...this.settings };
  }

  /**
   * Update multiple settings
   */
  async updateSettings(updates) {
    Object.assign(this.settings, updates);
    await this.saveSettings();
    Object.keys(updates).forEach(key => {
      this.applySetting(key, updates[key]);
    });
    console.log('Settings updated:', updates);
    return true;
  }

  /**
   * Reset to defaults
   */
  async resetToDefaults() {
    this.settings = { ...this.defaults };
    await this.saveSettings();
    this.applySettings();
    console.log('Settings reset to defaults');
    return true;
  }

  /**
   * Apply all settings
   */
  applySettings() {
    Object.keys(this.settings).forEach(key => {
      this.applySetting(key, this.settings[key]);
    });
  }

  /**
   * Apply a single setting
   */
  applySetting(key, value) {
    switch (key) {
      case 'theme':
        this.applyTheme(value);
        break;
      case 'accentColor':
        this.applyAccentColor(value);
        break;
      case 'fontSize':
        this.applyFontSize(value);
        break;
      case 'fontFamily':
        this.applyFontFamily(value);
        break;
      case 'compactMode':
        this.applyCompactMode(value);
        break;
      // Add more setting applications as needed
    }
  }

  /**
   * Apply theme
   */
  applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update CSS variables based on theme
    const root = document.documentElement;
    if (theme === 'light') {
      root.style.setProperty('--bg-primary', '#ffffff');
      root.style.setProperty('--bg-secondary', '#f5f5f5');
      root.style.setProperty('--bg-tertiary', '#e0e0e0');
      root.style.setProperty('--text-primary', '#1a1a1a');
      root.style.setProperty('--text-secondary', '#606060');
      root.style.setProperty('--border-color', '#d0d0d0');
    } else {
      root.style.setProperty('--bg-primary', '#1a1a1a');
      root.style.setProperty('--bg-secondary', '#2a2a2a');
      root.style.setProperty('--bg-tertiary', '#3a3a3a');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#b0b0b0');
      root.style.setProperty('--border-color', '#404040');
    }
  }

  /**
   * Apply accent color
   */
  applyAccentColor(color) {
    document.documentElement.style.setProperty('--accent-color', color);
  }

  /**
   * Apply font size
   */
  applyFontSize(size) {
    document.documentElement.style.setProperty('--font-size-md', `${size}px`);
  }

  /**
   * Apply font family
   */
  applyFontFamily(family) {
    const fontMap = {
      'system': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      'roboto': '"Roboto", sans-serif',
      'opensans': '"Open Sans", sans-serif',
      'arial': 'Arial, sans-serif'
    };
    
    const fontFamily = fontMap[family] || fontMap.system;
    document.documentElement.style.setProperty('--font-family', fontFamily);
  }

  /**
   * Apply compact mode
   */
  applyCompactMode(enabled) {
    if (enabled) {
      document.body.classList.add('compact-mode');
    } else {
      document.body.classList.remove('compact-mode');
    }
  }

  /**
   * Get search engine URL
   */
  getSearchEngineUrl(query) {
    const engines = {
      'google': `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      'duckduckgo': `https://duckduckgo.com/?q=${encodeURIComponent(query)}`,
      'bing': `https://www.bing.com/search?q=${encodeURIComponent(query)}`,
      'yahoo': `https://search.yahoo.com/search?p=${encodeURIComponent(query)}`,
      'ecosia': `https://www.ecosia.org/search?q=${encodeURIComponent(query)}`
    };
    
    const engine = this.get('searchEngine');
    return engines[engine] || engines.google;
  }
}

// Initialize settings manager when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.settingsManager = new SettingsManager();
});
