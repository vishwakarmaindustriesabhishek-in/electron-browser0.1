/**
 * Menu Builder
 * Creates the application menu
 */

const { Menu, app, shell } = require('electron');

class MenuBuilder {
  /**
   * Build the application menu
   */
  buildMenu(mainWindow) {
    const template = [
      // File Menu
      {
        label: 'File',
        submenu: [
          {
            label: 'New Tab',
            accelerator: 'CmdOrCtrl+T',
            click: () => {
              mainWindow.webContents.send('new-tab');
            }
          },
          {
            label: 'New Window',
            accelerator: 'CmdOrCtrl+N',
            click: () => {
              // Create new window
              const WindowManager = require('./window-manager');
              WindowManager.createMainWindow();
            }
          },
          {
            label: 'New Private Window',
            accelerator: 'CmdOrCtrl+Shift+N',
            click: () => {
              const WindowManager = require('./window-manager');
              WindowManager.createIncognitoWindow();
            }
          },
          { type: 'separator' },
          {
            label: 'Close Tab',
            accelerator: 'CmdOrCtrl+W',
            click: () => {
              mainWindow.webContents.send('close-tab');
            }
          },
          {
            label: 'Close Window',
            accelerator: 'CmdOrCtrl+Shift+W',
            role: 'close'
          },
          { type: 'separator' },
          {
            label: 'Quit',
            accelerator: 'CmdOrCtrl+Q',
            click: () => {
              app.quit();
            }
          }
        ]
      },
      // Edit Menu
      {
        label: 'Edit',
        submenu: [
          { role: 'undo' },
          { role: 'redo' },
          { type: 'separator' },
          { role: 'cut' },
          { role: 'copy' },
          { role: 'paste' },
          { role: 'selectAll' },
          { type: 'separator' },
          {
            label: 'Find',
            accelerator: 'CmdOrCtrl+F',
            click: () => {
              mainWindow.webContents.send('find-in-page');
            }
          }
        ]
      },
      // View Menu
      {
        label: 'View',
        submenu: [
          {
            label: 'Reload',
            accelerator: 'CmdOrCtrl+R',
            click: () => {
              mainWindow.webContents.send('reload-page');
            }
          },
          {
            label: 'Force Reload',
            accelerator: 'CmdOrCtrl+Shift+R',
            click: () => {
              mainWindow.webContents.send('force-reload-page');
            }
          },
          { type: 'separator' },
          {
            label: 'Zoom In',
            accelerator: 'CmdOrCtrl+Plus',
            click: () => {
              mainWindow.webContents.send('zoom-in');
            }
          },
          {
            label: 'Zoom Out',
            accelerator: 'CmdOrCtrl+-',
            click: () => {
              mainWindow.webContents.send('zoom-out');
            }
          },
          {
            label: 'Reset Zoom',
            accelerator: 'CmdOrCtrl+0',
            click: () => {
              mainWindow.webContents.send('zoom-reset');
            }
          },
          { type: 'separator' },
          { role: 'togglefullscreen' },
          {
            label: 'Toggle Developer Tools',
            accelerator: 'F12',
            click: () => {
              mainWindow.webContents.toggleDevTools();
            }
          }
        ]
      },
      // Navigate Menu
      {
        label: 'Navigate',
        submenu: [
          {
            label: 'Back',
            accelerator: 'Alt+Left',
            click: () => {
              mainWindow.webContents.send('navigate-back');
            }
          },
          {
            label: 'Forward',
            accelerator: 'Alt+Right',
            click: () => {
              mainWindow.webContents.send('navigate-forward');
            }
          },
          {
            label: 'Home',
            accelerator: 'Alt+Home',
            click: () => {
              mainWindow.webContents.send('navigate-home');
            }
          }
        ]
      },
      // Bookmarks Menu
      {
        label: 'Bookmarks',
        submenu: [
          {
            label: 'Bookmark This Page',
            accelerator: 'CmdOrCtrl+D',
            click: () => {
              mainWindow.webContents.send('bookmark-page');
            }
          },
          {
            label: 'Show All Bookmarks',
            accelerator: 'CmdOrCtrl+Shift+B',
            click: () => {
              mainWindow.webContents.send('show-bookmarks');
            }
          }
        ]
      },
      // Tools Menu
      {
        label: 'Tools',
        submenu: [
          {
            label: 'Downloads',
            accelerator: 'CmdOrCtrl+J',
            click: () => {
              mainWindow.webContents.send('show-downloads');
            }
          },
          {
            label: 'History',
            accelerator: 'CmdOrCtrl+H',
            click: () => {
              mainWindow.webContents.send('show-history');
            }
          },
          {
            label: 'Settings',
            accelerator: 'CmdOrCtrl+,',
            click: () => {
              mainWindow.webContents.send('show-settings');
            }
          },
          { type: 'separator' },
          {
            label: 'NeuroX AI',
            accelerator: 'CmdOrCtrl+Shift+A',
            click: () => {
              mainWindow.webContents.send('toggle-neurox');
            }
          },
          {
            label: 'Customize',
            click: () => {
              mainWindow.webContents.send('show-customize');
            }
          },
          { type: 'separator' },
          {
            label: 'Task Manager',
            accelerator: 'Shift+Esc',
            click: () => {
              mainWindow.webContents.send('show-task-manager');
            }
          }
        ]
      },
      // Help Menu
      {
        label: 'Help',
        submenu: [
          {
            label: 'About vOrbit',
            click: () => {
              mainWindow.webContents.send('show-about');
            }
          },
          {
            label: 'Documentation',
            click: () => {
              shell.openExternal('https://github.com/viswakarma/vorbit');
            }
          },
          { type: 'separator' },
          {
            label: 'Report Issue',
            click: () => {
              shell.openExternal('https://github.com/viswakarma/vorbit/issues');
            }
          }
        ]
      }
    ];

    const menu = Menu.buildFromTemplate(template);
    Menu.setApplicationMenu(menu);
    
    return menu;
  }
}

module.exports = new MenuBuilder();
