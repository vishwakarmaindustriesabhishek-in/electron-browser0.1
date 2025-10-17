/**
 * Protocol Handler
 * Handles custom vorbit:// protocol
 */

const { protocol } = require('electron');
const path = require('path');
const fs = require('fs');

class ProtocolHandler {
  /**
   * Register the vorbit:// protocol
   */
  register() {
    protocol.registerFileProtocol('vorbit', (request, callback) => {
      const url = request.url.substring(9); // Remove 'vorbit://'
      let route = url.split('?')[0]; // Remove query params
      route = route.replace(/\/$/, ''); // Remove trailing slash
      
      console.log(`Protocol handler: vorbit://${route}`);
      
      // Map vorbit:// URLs to local HTML files
      const routeMap = {
        'home': 'views/home.html',
        '': 'views/home.html', // Default to home
        'settings': 'views/settings.html',
        'bookmarks': 'views/bookmarks.html',
        'history': 'views/history.html',
        'downloads': 'views/downloads.html',
        'about': 'views/about.html',
        'neurox': 'views/neurox.html',
        'neurox-settings': 'views/neurox-settings.html',
        'customize': 'views/customize.html',
        'themes': 'views/themes.html',
        'profiles': 'views/profiles.html',
        'task-manager': 'views/task-manager.html',
        'extensions': 'views/extensions.html',
        'incognito': 'views/incognito.html'
      };

      const filePath = routeMap[route];
      
      if (filePath) {
        const fullPath = path.join(__dirname, '../../', filePath);
        
        // Check if file exists
        if (fs.existsSync(fullPath)) {
          callback({ path: fullPath });
        } else {
          // File doesn't exist yet, return error page
          callback({ path: path.join(__dirname, '../../views/error/404.html') });
        }
      } else {
        // Unknown route
        callback({ path: path.join(__dirname, '../../views/error/404.html') });
      }
    });

    console.log('Custom protocol vorbit:// registered');
  }

  /**
   * Unregister the protocol
   */
  unregister() {
    protocol.unregisterProtocol('vorbit');
  }
}

module.exports = new ProtocolHandler();
