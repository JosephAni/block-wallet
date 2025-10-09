# BlockWallet - Advanced Web3 DApp

A comprehensive blockchain wallet application with NFT marketplace, mining/staking features, and multi-chain support.

## 🚀 Features

### 🎨 Modern UI/UX

- **Beautiful Landing Page** with animated gradients and floating orbs
- **Responsive Design** that works on desktop, tablet, and mobile
- **Smooth Animations** and transitions throughout
- **Dark Theme** with purple/blue gradient accents
- **Professional Navigation** with active state indicators

### 💰 Wallet Management

- **Multi-Chain Support** - Ethereum, Solana, Flow, Polygon, and more
- **Multiple Wallet Providers** - MetaMask, Phantom, WalletConnect, Solflare, Torus, WalletLink, and FCL
- **Real-time Balance Tracking** - View all your token holdings in one place
- **Quick Actions** - Send, receive, swap, and bridge tokens
- **Transaction History** - Track your recent activity

### 🖼️ NFT Marketplace

- **Browse & Discover** - Explore NFT collections with beautiful gallery view
- **Search & Filter** - Find NFTs by name, collection, or category
- **Category Navigation** - Filter by art, gaming, collectibles, photography, and music
- **Like & Favorite** - Save your favorite NFTs for later
- **Buy NFTs** - Purchase NFTs directly (Rarible SDK integration ready)
- **Collection Stats** - View total volume, floor price, and active traders
- **Responsive Grid** - Beautiful card layout that adapts to any screen size

### ⛏️ Mining & Staking

- **Mining Control Panel** - Start/stop mining with real-time hash rate monitoring
- **Mining Pools** - Join various pools (Ethereum, Bitcoin, Solana, Polygon)
- **Staking Rewards** - Stake tokens to earn passive income
- **APY Tracking** - View and compare different pool APYs (8% - 18%)
- **Dashboard Stats** - Monitor total staked, earnings, hash rate, and APY
- **Flexible Lock Periods** - Choose from flexible, 7-day, or 30-day locks
- **Animated Mining** - Visual feedback when mining is active

## 🛠️ Tech Stack

- **React 19** - Latest React with hooks
- **TypeScript** - Type-safe development
- **React Router v6** - Client-side routing
- **Rarible SDK** - Multi-chain blockchain connectivity
- **React Icons** - Beautiful icon library
- **CSS3** - Custom styling with gradients, animations, and glassmorphism

## 📦 Installation

1. **Install Dependencies**

   ```bash
   cd wallet
   npm install
   # or
   yarn install
   ```

2. **Start Development Server**

   ```bash
   npm start
   # or
   yarn start
   ```

3. **Build for Production**

   ```bash
   npm run build
   # or
   yarn build
   ```

## 🏗️ Project Structure

```text
wallet/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx          # Main navigation component
│   │   └── Navigation.css
│   ├── pages/
│   │   ├── Landing.tsx             # Landing page with hero section
│   │   ├── Landing.css
│   │   ├── Wallet.tsx              # Wallet management page
│   │   ├── Wallet.css
│   │   ├── Marketplace.tsx         # NFT marketplace
│   │   ├── Marketplace.css
│   │   ├── Mining.tsx              # Mining & staking dashboard
│   │   └── Mining.css
│   ├── connector/
│   │   ├── connectors-setup.ts     # Blockchain connector configuration
│   │   └── sdk-connection-provider.tsx
│   ├── App.tsx                     # Main app component with routing
│   ├── App.css
│   ├── index.tsx
│   └── index.css
├── public/
├── package.json
└── README.md
```

## 🎯 Available Routes

- `/` - Landing page with features overview
- `/wallet` - Connect wallet and manage assets
- `/marketplace` - Browse and trade NFTs
- `/mining` - Mine tokens and stake for rewards

## 🔗 Supported Blockchains

- **Ethereum** (Mainnet, Ropsten, Rinkeby, E2E)
- **Polygon** (Mainnet, Mumbai Testnet)
- **Solana** (Mainnet, Devnet)
- **Flow** (Mainnet, Testnet)

## 💼 Supported Wallets

- **MetaMask** - Browser extension wallet
- **Phantom** - Solana wallet
- **Solflare** - Solana wallet
- **WalletConnect** - Mobile wallet connection
- **WalletLink** - Coinbase Wallet
- **Torus** - Email/social login wallet
- **FCL** - Flow wallet

## 🎨 Design Highlights

### Color Palette

- **Primary Gradient**: Purple to Blue (#667eea → #764ba2)
- **Secondary Gradients**: Various vibrant gradients for different sections
- **Background**: Dark navy (#0f0f23, #1a1a3e)
- **Accent Colors**: Green (#4ade80), Red (#ef4444), Yellow (#fbbf24)

### Key Features

- **Glassmorphism** - Frosted glass effect on cards
- **Animated Gradients** - Smooth color transitions
- **Floating Orbs** - Background animation effects
- **Responsive Grid** - Adapts to all screen sizes
- **Smooth Transitions** - 0.3s ease transitions on interactive elements
- **Custom Scrollbar** - Styled to match the gradient theme

## 🔄 Integration Notes

### Rarible SDK Integration

The app is set up with Rarible SDK connectors for:

- Fetching NFTs from marketplace
- Buying/selling NFTs
- Managing wallet connections
- Multi-chain support

To enable full functionality, you'll need to:

1. Connect to Rarible API endpoints
2. Implement NFT fetching logic in Marketplace.tsx
3. Add transaction handling for buy/sell operations
4. Integrate real token balance fetching in Wallet.tsx

### Mining/Staking Integration

Currently uses mock data. To enable real mining/staking:

1. Connect to mining pool APIs
2. Implement staking contract interactions
3. Add reward claim functionality
4. Real-time hash rate monitoring

## 📱 Responsive Breakpoints

- **Desktop**: > 768px
- **Tablet**: 768px
- **Mobile**: < 768px

All components are fully responsive and adapt to different screen sizes.

## 🚦 Getting Started

1. **Connect Your Wallet**
   - Click "Connect Wallet" in navigation or on landing page
   - Choose your wallet provider
   - Approve the connection

2. **Explore Marketplace**
   - Browse NFT collections
   - Use search and filters
   - Like your favorites
   - Purchase NFTs (when wallet is connected)

3. **Start Mining/Staking**
   - Navigate to Mining page
   - Choose between Mining or Staking tabs
   - Select a pool
   - Start earning rewards

## 🛡️ Security Features

- **No Private Key Storage** - Keys never leave your wallet
- **Read-Only by Default** - Explicit approval for transactions
- **Secure Connections** - HTTPS/WSS only
- **Local Storage** - Only connection preferences stored

## 🎓 Learning Resources

- [Rarible SDK Documentation](https://docs.rarible.org/)
- [React Router Documentation](https://reactrouter.com/)
- [Web3 Development Guide](https://ethereum.org/en/developers/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

## Built with ❤️ by [Joseph Ani UX/UI Blockchain Developer

### Making Web3 accessible and beautiful for everyone
# block-wallet
