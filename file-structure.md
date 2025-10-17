# vOrbit Browser - File Structure

## Complete Directory Structure

```
vOrbit/
│
├── package.json                    # Project configuration and dependencies
├── package-lock.json               # Locked dependency versions
├── README.md                       # Project documentation
├── plan.md                         # Development plan and roadmap
├── file-structure.md               # This file - complete file structure
├── .gitignore                      # Git ignore rules
├── LICENSE                         # Project license
│
├── main.js                         # Electron main process entry point
│
├── src/                            # Source code directory
│   ├── main/                       # Main process code
│   │   ├── index.js               # Main process initialization
│   │   ├── window-manager.js      # Window creation and management
│   │   ├── protocol-handler.js    # Custom vorbit:// protocol handler
│   │   ├── menu.js                # Application menu
│   │   ├── ipc-handlers.js        # IPC communication handlers
│   │   ├── download-manager.js    # Download handling
│   │   └── auto-updater.js        # Auto-update functionality
│   │
│   ├── preload/                    # Preload scripts
│   │   ├── preload.js             # Main preload script
│   │   ├── api.js                 # Exposed API to renderer
│   │   └── security.js            # Security configurations
│   │
│   ├── renderer/                   # Renderer process code
│   │   ├── js/                    # JavaScript files
│   │   │   ├── browser.js         # Main browser logic
│   │   │   ├── tabs.js            # Tab management
│   │   │   ├── navigation.js      # Navigation controls
│   │   │   ├── bookmarks.js       # Bookmark management
│   │   │   ├── history.js         # History tracking
│   │   │   ├── downloads.js       # Download UI
│   │   │   ├── settings.js        # Settings management
│   │   │   ├── themes.js          # Theme system
│   │   │   ├── customization.js   # UI customization
│   │   │   ├── profiles.js        # User profiles
│   │   │   ├── neurox-ai.js       # NeuroX AI integration
│   │   │   ├── shortcuts.js       # Keyboard shortcuts
│   │   │   ├── context-menu.js    # Right-click menus
│   │   │   └── utils.js           # Utility functions
│   │   │
│   │   ├── css/                   # Stylesheets
│   │   │   ├── main.css           # Main browser styles
│   │   │   ├── tabs.css           # Tab bar styles
│   │   │   ├── navigation.css     # Navigation bar styles
│   │   │   ├── themes/            # Theme files
│   │   │   │   ├── dark.css       # Dark theme
│   │   │   │   ├── light.css      # Light theme
│   │   │   │   ├── system.css     # System theme
│   │   │   │   └── custom/        # User custom themes
│   │   │   ├── pages/             # Page-specific styles
│   │   │   │   ├── home.css       # Homepage styles
│   │   │   │   ├── settings.css   # Settings page styles
│   │   │   │   ├── bookmarks.css  # Bookmarks page styles
│   │   │   │   ├── history.css    # History page styles
│   │   │   │   ├── downloads.css  # Downloads page styles
│   │   │   │   ├── neurox.css     # NeuroX AI styles
│   │   │   │   └── customize.css  # Customization page styles
│   │   │   └── variables.css      # CSS variables and tokens
│   │   │
│   │   └── components/            # Reusable UI components
│   │       ├── tab.js             # Tab component
│   │       ├── button.js          # Button component
│   │       ├── modal.js           # Modal dialog
│   │       ├── dropdown.js        # Dropdown menu
│   │       ├── tooltip.js         # Tooltip component
│   │       └── ai-sidebar.js      # AI sidebar component
│   │
│   ├── ai/                         # AI integration
│   │   ├── neurox-client.js       # NeuroX API client
│   │   ├── ai-features.js         # AI feature implementations
│   │   ├── summarization.js       # Page summarization
│   │   ├── translation.js         # AI translation
│   │   ├── search.js              # AI-powered search
│   │   ├── assistant.js           # AI assistant logic
│   │   └── prompts/               # AI prompt templates
│   │       ├── summarize.json     # Summarization prompts
│   │       ├── translate.json     # Translation prompts
│   │       ├── explain.json       # Explanation prompts
│   │       └── custom.json        # User custom prompts
│   │
│   └── utils/                      # Utility modules
│       ├── storage.js             # Data storage utilities
│       ├── encryption.js          # Encryption utilities
│       ├── validation.js          # Input validation
│       ├── url-parser.js          # URL parsing and validation
│       ├── logger.js              # Logging system
│       └── constants.js           # Application constants
│
├── views/                          # HTML pages
│   ├── index.html                 # Main browser window
│   ├── home.html                  # Custom homepage (vorbit://home)
│   ├── settings.html              # Settings page (vorbit://settings)
│   ├── bookmarks.html             # Bookmarks manager (vorbit://bookmarks)
│   ├── history.html               # History page (vorbit://history)
│   ├── downloads.html             # Downloads manager (vorbit://downloads)
│   ├── about.html                 # About page (vorbit://about)
│   ├── neurox.html                # NeuroX AI interface (vorbit://neurox)
│   ├── neurox-settings.html       # NeuroX AI settings (vorbit://neurox-settings)
│   ├── customize.html             # Customization center (vorbit://customize)
│   ├── themes.html                # Theme gallery (vorbit://themes)
│   ├── profiles.html              # User profiles (vorbit://profiles)
│   ├── task-manager.html          # Task manager (vorbit://task-manager)
│   ├── extensions.html            # Extensions manager (vorbit://extensions)
│   └── error/                     # Error pages
│       ├── 404.html               # Page not found
│       ├── connection-error.html  # Connection error
│       ├── dns-error.html         # DNS error
│       └── certificate-error.html # SSL certificate error
│
├── icons/                          # Application icons (93+ files)
│   ├── vorbit.png                 # Main app icon (1.2MB)
│   ├── neurox.png                 # NeuroX AI icon (1.2MB)
│   ├── icon.ico                   # Windows icon
│   ├── icon.icns                  # macOS icon
│   ├── icon.png                   # Linux icon
│   │
│   ├── navigation/                # Navigation icons (organized)
│   │   ├── arrow_back_24dp.svg
│   │   ├── arrow_forward_24dp.svg
│   │   ├── refresh_24dp.svg
│   │   ├── home_24dp.svg
│   │   └── ...
│   │
│   ├── controls/                  # Control icons
│   │   ├── close_24dp.svg
│   │   ├── minimize_24dp.svg
│   │   ├── fullscreen_24dp.svg
│   │   ├── settings_24dp.svg
│   │   └── ...
│   │
│   └── ui/                        # UI icons
│       ├── star_24dp.svg
│       ├── download_24dp.svg
│       ├── search_24dp.svg
│       ├── zoom_in_24dp.svg
│       └── ...
│
├── data/                           # User data directory
│   ├── profiles/                  # User profiles
│   │   ├── default/               # Default profile
│   │   │   ├── bookmarks.json     # Bookmarks data
│   │   │   ├── history.json       # Browsing history
│   │   │   ├── settings.json      # Profile settings
│   │   │   ├── downloads.json     # Download history
│   │   │   ├── cookies.json       # Cookies (encrypted)
│   │   │   ├── cache/             # Cache directory
│   │   │   └── extensions/        # Installed extensions
│   │   │
│   │   ├── work/                  # Work profile (example)
│   │   └── personal/              # Personal profile (example)
│   │
│   ├── themes/                    # User themes
│   │   ├── installed/             # Installed themes
│   │   └── custom/                # User-created themes
│   │
│   ├── ai/                        # AI data
│   │   ├── conversations.db       # AI conversation history (SQLite)
│   │   ├── prompts.json           # Custom AI prompts
│   │   └── settings.json          # AI settings
│   │
│   └── app-settings.json          # Global app settings
│
├── assets/                         # Static assets
│   ├── images/                    # Images
│   │   ├── splash.png             # Splash screen
│   │   ├── logo.png               # App logo
│   │   ├── backgrounds/           # Background images
│   │   └── widgets/               # Widget images
│   │
│   ├── fonts/                     # Custom fonts
│   │   ├── Roboto/                # Roboto font family
│   │   ├── OpenSans/              # Open Sans font family
│   │   └── custom/                # User custom fonts
│   │
│   └── sounds/                    # Sound effects (optional)
│       ├── notification.mp3
│       ├── download-complete.mp3
│       └── tab-close.mp3
│
├── locales/                        # Internationalization
│   ├── en.json                    # English
│   ├── es.json                    # Spanish
│   ├── fr.json                    # French
│   ├── de.json                    # German
│   ├── hi.json                    # Hindi
│   └── ...
│
├── build/                          # Build configuration
│   ├── icons/                     # Build icons for different platforms
│   │   ├── icon.ico               # Windows
│   │   ├── icon.icns              # macOS
│   │   └── icon.png               # Linux
│   │
│   ├── installer/                 # Installer resources
│   │   ├── background.png         # Installer background
│   │   └── license.txt            # License text
│   │
│   └── notarize.js                # macOS notarization script
│
├── tests/                          # Test files
│   ├── unit/                      # Unit tests
│   │   ├── tabs.test.js
│   │   ├── bookmarks.test.js
│   │   ├── history.test.js
│   │   └── ...
│   │
│   ├── integration/               # Integration tests
│   │   ├── browser.test.js
│   │   ├── ai.test.js
│   │   └── ...
│   │
│   └── e2e/                       # End-to-end tests
│       ├── navigation.test.js
│       ├── customization.test.js
│       └── ...
│
├── docs/                           # Documentation
│   ├── API.md                     # API documentation
│   ├── CONTRIBUTING.md            # Contribution guidelines
│   ├── CHANGELOG.md               # Version changelog
│   ├── USER_GUIDE.md              # User guide
│   ├── DEVELOPER_GUIDE.md         # Developer guide
│   ├── CUSTOMIZATION.md           # Customization guide
│   ├── AI_FEATURES.md             # AI features documentation
│   └── screenshots/               # Screenshots for documentation
│
├── scripts/                        # Build and utility scripts
│   ├── build.js                   # Build script
│   ├── dev.js                     # Development script
│   ├── clean.js                   # Clean build artifacts
│   ├── package.js                 # Package for distribution
│   └── icon-generator.js          # Generate icons for platforms
│
├── dist/                           # Distribution builds (generated)
│   ├── linux/                     # Linux builds
│   │   ├── vOrbit-0.1.0.AppImage
│   │   └── vOrbit-0.1.0.deb
│   │
│   ├── win/                       # Windows builds
│   │   ├── vOrbit-Setup-0.1.0.exe
│   │   └── vOrbit-0.1.0-win.zip
│   │
│   └── mac/                       # macOS builds
│       ├── vOrbit-0.1.0.dmg
│       └── vOrbit-0.1.0-mac.zip
│
└── node_modules/                   # Node.js dependencies (generated)

```

## Key Files Description

### Root Level Files

| File | Description |
|------|-------------|
| `package.json` | NPM package configuration, dependencies, scripts |
| `main.js` | Electron main process entry point |
| `README.md` | Project overview and setup instructions |
| `plan.md` | Development roadmap and feature planning |
| `file-structure.md` | This file - complete project structure |
| `.gitignore` | Git ignore patterns |
| `LICENSE` | Software license (MIT) |

### Main Process (`src/main/`)

| File | Purpose |
|------|---------|
| `index.js` | Main process initialization and app lifecycle |
| `window-manager.js` | Create and manage browser windows |
| `protocol-handler.js` | Handle vorbit:// custom protocol |
| `menu.js` | Application menu (File, Edit, View, etc.) |
| `ipc-handlers.js` | Inter-process communication handlers |
| `download-manager.js` | Handle file downloads |
| `auto-updater.js` | Check and install updates |

### Renderer Process (`src/renderer/`)

| Directory/File | Purpose |
|----------------|---------|
| `js/browser.js` | Core browser functionality |
| `js/tabs.js` | Tab creation, switching, closing |
| `js/navigation.js` | Back, forward, refresh, URL navigation |
| `js/bookmarks.js` | Bookmark CRUD operations |
| `js/history.js` | Browsing history tracking |
| `js/neurox-ai.js` | NeuroX AI integration and features |
| `js/customization.js` | UI customization logic |
| `css/themes/` | Theme stylesheets (dark, light, custom) |

### AI Integration (`src/ai/`)

| File | Purpose |
|------|---------|
| `neurox-client.js` | NeuroX API client and authentication |
| `summarization.js` | Page summarization with AI |
| `translation.js` | AI-powered translation |
| `search.js` | Smart search with AI |
| `assistant.js` | AI chat assistant logic |
| `prompts/` | AI prompt templates (JSON) |

### Views (`views/`)

| File | vorbit:// URL | Purpose |
|------|---------------|---------|
| `index.html` | N/A | Main browser window |
| `home.html` | `vorbit://home` | Custom homepage |
| `settings.html` | `vorbit://settings` | Settings panel |
| `bookmarks.html` | `vorbit://bookmarks` | Bookmarks manager |
| `history.html` | `vorbit://history` | Browsing history |
| `downloads.html` | `vorbit://downloads` | Download manager |
| `neurox.html` | `vorbit://neurox` | AI chat interface |
| `customize.html` | `vorbit://customize` | Customization center |
| `themes.html` | `vorbit://themes` | Theme gallery |
| `profiles.html` | `vorbit://profiles` | User profiles |

### Data Storage (`data/`)

| Directory | Purpose |
|-----------|---------|
| `profiles/` | User profile data (bookmarks, history, settings) |
| `themes/` | Installed and custom themes |
| `ai/` | AI conversation history and settings |
| `app-settings.json` | Global application settings |

### Icons (`icons/`)

- **93+ Material Design icons** for UI elements
- **vorbit.png** - Main application icon
- **neurox.png** - NeuroX AI branding icon
- Organized into subdirectories: navigation, controls, ui

## File Naming Conventions

- **JavaScript**: `kebab-case.js` (e.g., `window-manager.js`)
- **CSS**: `kebab-case.css` (e.g., `main.css`)
- **HTML**: `kebab-case.html` (e.g., `neurox-settings.html`)
- **JSON**: `kebab-case.json` (e.g., `app-settings.json`)
- **Components**: `PascalCase.js` for classes, `kebab-case.js` for files

## Build Output

The `dist/` directory contains platform-specific builds:
- **Linux**: `.AppImage`, `.deb` packages
- **Windows**: `.exe` installer, `.zip` portable
- **macOS**: `.dmg` installer, `.zip` portable

## Development vs Production

### Development
- Source files in `src/`
- Hot reload enabled
- DevTools accessible
- Unminified code

### Production
- Bundled and minified
- Code obfuscation
- Optimized assets
- Auto-update enabled

---

**Note**: This structure is designed for scalability and maintainability. Directories marked as "generated" (`node_modules/`, `dist/`) are created during build/install and should not be committed to version control.

**Last Updated**: 2025-10-17
