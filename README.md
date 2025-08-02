# Shopify Console Mirror

![Shopify](https://img.shields.io/badge/Shopify-96BF48?logo=shopify&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?logo=node.js&logoColor=white)
![macOS](https://img.shields.io/badge/macOS-000000?logo=apple&logoColor=white)

> **See Chrome DevTools console output directly in your terminal** while developing Shopify themes - no project modifications required!

Stop alt-tabbing between DevTools and your terminal. This tool mirrors all JavaScript errors, warnings, and logs from your Shopify theme directly to your CLI.

## ✨ Features

- **Zero project changes** - Works with any existing Shopify theme
- **Real-time console output** - See errors as they happen
- **Shopify-optimized** - Filters out Shopify tracking noise
- **Color-coded output** - Errors in red, warnings in yellow
- **Auto-adds `?debug=true`** - Better Liquid error visibility
- **Works with all Shopify CLI versions**

## 🚀 Installation

### 1. Clone the repository

### 2. Install dependencies
\`\`\`
npm install
\`\`\`

### 3. Add to your PATH
\`\`\`
echo 'export PATH="$HOME/.shopify-tools/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
\`\`\`

## 💻 Usage

From **any Shopify theme directory**:

\`\`\`
shopify-debug your-store-name
\`\`\`

### Example:
\`\`\`
cd ~/Projects/your-shopify-theme
shopify-debug your-store-name
\`\`\`

## 🌟 What You'll See

\`\`\`
🚀 Starting Shopify server for your-store-name...
⏳ Waiting for Shopify server on port 9292...
🧹 Cleaning up previous Chrome instances...
🔍 Opening Chrome with debug tools...
📡 Mirroring console output to THIS terminal...
✅ Chrome console mirrored to terminal. Press Ctrl+C to exit.

[LOG     ] [Shopify] Theme v3.1.0 initialized
[WARNING ] Using deprecated 'sections.load()'
[SHOPIFY ERROR] Uncaught ReferenceError: cart is not defined
              at theme.js:42
\`\`\`

## ⚙️ Configuration

### Change the default store name
Edit \`~/.shopify-tools/bin/shopify-debug\` and change:
\`\`\`bash
STORE="\${1:-your-store-name}"
\`\`\`
to your default store:
\`\`\`bash
STORE="\${1:-my-shopify-store}"
\`\`\`

## 🤝 Contributing

Contributions are welcome! Please open an issue or PR for:

- Additional Shopify noise filters
- Windows/Linux compatibility
- Improved error handling
- Documentation improvements