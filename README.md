# vOrbit Browser

<div align="center">
  <img src="icons/vorbit.png" alt="vOrbit Logo" width="120" height="120">
  
  <h3>A Full-Featured AI-Powered Web Browser</h3>
  
  <p>
    <strong>Version:</strong> 0.1.0<br>
    <strong>Company:</strong> Viswakarma Industries<br>
    <strong>Powered by:</strong> Vishwakarma Express<br>
    <strong>AI:</strong> NeuroX AI
  </p>
</div>

---

## 🚀 Features

### Core Browser Features
- ✅ **Multiple Tab Support** - Pin, mute, and duplicate tabs
- ✅ **Smart Address Bar** - Omnibox with autocomplete
- ✅ **Navigation Controls** - Back, forward, refresh, home
- ✅ **Bookmarks System** - Organize with folders
- ✅ **Download Manager** - Pause, resume, and manage downloads
- ✅ **Browsing History** - Search and manage your history
- ✅ **Private Mode** - Incognito browsing

### 🤖 NeuroX AI Integration
- **AI Sidebar** - Floating assistant accessible from any page
- **Smart Search** - Natural language queries
- **Page Summarization** - TL;DR and key points extraction
- **Translation** - AI-powered multilingual translation
- **Writing Assistant** - Help with forms and emails
- **Reading Assistant** - Explain complex text
- **Code Assistant** - For developers

### 🎨 Full Customization
- **Themes** - Dark, light, and custom themes
- **Layout** - Customize toolbar, tabs, and sidebar
- **Colors** - Full color palette customization
- **Fonts** - Choose your preferred fonts
- **Shortcuts** - Custom keyboard shortcuts
- **Profiles** - Multiple user profiles

### 🔒 Security & Privacy
- HTTPS validation and indicators
- Certificate error handling
- Privacy-focused AI (local processing option)
- Popup blocker
- Safe browsing warnings

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. **Clone or download the repository**
   ```bash
   git clone https://github.com/vishwakarmaindustriesabhishek-in/electron-browser0.1.git
   cd electron-browser0.1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the browser**
   ```bash
   npm start
   ```

### Development Mode
```bash
npm run dev
```

### Build for Distribution

**Linux:**
```bash
npm run build:linux
```

**Windows:**
```bash
npm run build:win
```

**macOS:**
```bash
npm run build:mac
```

## 🎯 Quick Start

1. Launch vOrbit
2. The browser opens with the custom homepage (`vorbit://home`)
3. Enter a URL or search query in the address bar
4. Click the NeuroX AI button to access AI features
5. Customize your experience via `vorbit://customize`

## 🔗 Custom Protocol (vorbit://)

vOrbit supports custom internal URLs:

- `vorbit://home` - Custom homepage
- `vorbit://settings` - Browser settings
- `vorbit://bookmarks` - Bookmarks manager
- `vorbit://history` - Browsing history
- `vorbit://downloads` - Download manager
- `vorbit://neurox` - NeuroX AI interface
- `vorbit://customize` - Customization center
- `vorbit://themes` - Theme gallery
- `vorbit://about` - About vOrbit

## ⌨️ Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| New Tab | `Ctrl/Cmd + T` |
| Close Tab | `Ctrl/Cmd + W` |
| New Window | `Ctrl/Cmd + N` |
| Private Window | `Ctrl/Cmd + Shift + N` |
| Reload | `Ctrl/Cmd + R` |
| Force Reload | `Ctrl/Cmd + Shift + R` |
| Zoom In | `Ctrl/Cmd + Plus` |
| Zoom Out | `Ctrl/Cmd + Minus` |
| Reset Zoom | `Ctrl/Cmd + 0` |
| Back | `Alt + Left` |
| Forward | `Alt + Right` |
| Home | `Alt + Home` |
| Bookmark Page | `Ctrl/Cmd + D` |
| Bookmarks | `Ctrl/Cmd + Shift + B` |
| Downloads | `Ctrl/Cmd + J` |
| History | `Ctrl/Cmd + H` |
| Settings | `Ctrl/Cmd + ,` |
| NeuroX AI | `Ctrl/Cmd + Shift + A` |
| Developer Tools | `F12` |
| Task Manager | `Shift + Esc` |

## 📁 Project Structure

```
vOrbit/
├── main.js                 # Electron main process
├── package.json            # Project configuration
├── src/
│   ├── main/              # Main process modules
│   ├── preload/           # Preload scripts
│   ├── renderer/          # Renderer process (UI)
│   ├── ai/                # NeuroX AI integration
│   └── utils/             # Utility modules
├── views/                 # HTML pages
├── icons/                 # Application icons
├── data/                  # User data
└── docs/                  # Documentation
```

## 🛠️ Development

### Technologies Used
- **Electron** - Cross-platform desktop framework
- **HTML/CSS/JavaScript** - UI and functionality
- **NeuroX AI** - AI integration (coming soon)

### Contributing
Contributions are welcome! Please read our [Contributing Guidelines](docs/CONTRIBUTING.md) first.

## 📝 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🤝 Support

- **Issues:** [GitHub Issues](https://github.com/vishwakarmaindustriesabhishek-in/electron-browser0.1/issues)
- **Documentation:** [User Guide](docs/USER_GUIDE.md)
- **Email:** support@viswakarma.com

## 🎯 Roadmap

### v0.1 (Current)
- ✅ Core browser functionality
- ✅ Tab management
- ✅ Navigation controls
- ✅ Custom protocol (vorbit://)
- ✅ Basic NeuroX AI integration
- ✅ Customization system

### v0.2 (Planned)
- 🔄 Full NeuroX AI features
- 🔄 Extensions support
- 🔄 Sync across devices
- 🔄 Password manager
- 🔄 Advanced customization

### v0.3 (Future)
- 🔄 Web3 integration
- 🔄 VPN support
- 🔄 Advanced privacy features
- 🔄 Mobile version

## 🌟 Acknowledgments

- **Viswakarma Industries** - Development and design
- **Vishwakarma Express** - Core technology
- **NeuroX AI** - AI integration
- **Electron** - Framework
- **Material Design** - Icons

---

<div align="center">
  <p>Made with ❤️ by Viswakarma Industries</p>
  <p>Powered by Vishwakarma Express • NeuroX AI</p>
</div>
