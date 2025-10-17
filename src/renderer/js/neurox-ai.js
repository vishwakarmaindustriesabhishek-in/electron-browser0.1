/**
 * NeuroX AI Integration
 * Handles AI assistant functionality
 */

class NeuroXAI {
  constructor() {
    this.sidebarOpen = false;
    this.init();
  }

  /**
   * Initialize NeuroX AI
   */
  init() {
    console.log('Initializing NeuroX AI...');

    this.sidebar = document.getElementById('aiSidebar');
    this.neuroxBtn = document.getElementById('neuroxBtn');
    this.closeSidebarBtn = document.getElementById('closeSidebarBtn');
    this.aiInput = document.getElementById('aiInput');
    this.aiSendBtn = document.getElementById('aiSendBtn');
    this.aiChatContainer = document.getElementById('aiChatContainer');

    this.setupEventListeners();

    console.log('NeuroX AI initialized');
  }

  /**
   * Setup event listeners
   */
  setupEventListeners() {
    // Toggle sidebar button
    if (this.neuroxBtn) {
      this.neuroxBtn.addEventListener('click', () => {
        this.toggleSidebar();
      });
    }

    // Close sidebar button
    if (this.closeSidebarBtn) {
      this.closeSidebarBtn.addEventListener('click', () => {
        this.closeSidebar();
      });
    }

    // Send message
    if (this.aiSendBtn) {
      this.aiSendBtn.addEventListener('click', () => {
        this.sendMessage();
      });
    }

    // Enter key to send
    if (this.aiInput) {
      this.aiInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          this.sendMessage();
        }
      });
    }
  }

  /**
   * Toggle AI sidebar
   */
  toggleSidebar() {
    if (this.sidebarOpen) {
      this.closeSidebar();
    } else {
      this.openSidebar();
    }
  }

  /**
   * Open AI sidebar
   */
  openSidebar() {
    if (this.sidebar) {
      this.sidebar.classList.remove('hidden');
      this.sidebarOpen = true;
      
      if (this.neuroxBtn) {
        this.neuroxBtn.classList.add('active');
      }

      // Focus input
      if (this.aiInput) {
        setTimeout(() => {
          this.aiInput.focus();
        }, 300);
      }
    }
  }

  /**
   * Close AI sidebar
   */
  closeSidebar() {
    if (this.sidebar) {
      this.sidebar.classList.add('hidden');
      this.sidebarOpen = false;
      
      if (this.neuroxBtn) {
        this.neuroxBtn.classList.remove('active');
      }
    }
  }

  /**
   * Send message to AI
   */
  async sendMessage() {
    if (!this.aiInput || !this.aiInput.value.trim()) return;

    const message = this.aiInput.value.trim();
    this.aiInput.value = '';

    // Add user message to chat
    this.addMessageToChat('user', message);

    // Simulate AI response (will be replaced with actual API call)
    setTimeout(() => {
      const response = this.generateMockResponse(message);
      this.addMessageToChat('ai', response);
    }, 1000);
  }

  /**
   * Add message to chat
   */
  addMessageToChat(sender, message) {
    if (!this.aiChatContainer) return;

    const messageElement = document.createElement('div');
    messageElement.className = `ai-message ai-message-${sender}`;
    
    const messageContent = document.createElement('div');
    messageContent.className = 'ai-message-content';
    messageContent.textContent = message;
    
    messageElement.appendChild(messageContent);
    this.aiChatContainer.appendChild(messageElement);

    // Scroll to bottom
    this.aiChatContainer.scrollTop = this.aiChatContainer.scrollHeight;
  }

  /**
   * Generate mock AI response
   * TODO: Replace with actual NeuroX API integration
   */
  generateMockResponse(message) {
    const responses = [
      "I'm NeuroX AI, currently in development. Full AI features will be available soon!",
      "That's an interesting question! The NeuroX AI integration is coming in the next update.",
      "I'm here to help! Once fully integrated, I'll be able to assist with page summaries, translations, and much more.",
      "Great question! The NeuroX AI system is being developed to provide intelligent browsing assistance."
    ];

    return responses[Math.floor(Math.random() * responses.length)];
  }

  /**
   * Summarize current page
   * TODO: Implement with NeuroX API
   */
  async summarizePage() {
    console.log('Summarizing current page...');
    // Will be implemented with NeuroX API
  }

  /**
   * Translate current page
   * TODO: Implement with NeuroX API
   */
  async translatePage(targetLanguage) {
    console.log(`Translating page to ${targetLanguage}...`);
    // Will be implemented with NeuroX API
  }
}

// Initialize NeuroX AI when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  window.neuroxAI = new NeuroXAI();
});
