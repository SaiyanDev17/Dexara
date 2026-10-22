# Dexara — Frontend Web Application

> React + ethers.js frontend for the Dexara decentralized marketplace.

This folder contains the client-side user interface for Dexara. For the complete project documentation and full setup walkthrough, please refer to the [Root README](../README.md).

---

## ⚡ Quick Start

### 1. Prerequisites
- **Node.js**: v18.x or v20+ (LTS)
- **MetaMask Extension**: installed on your browser
- **Sepolia Testnet ETH**: for gas fees

### 2. Install Dependencies
```bash
npm install
```
*(If you encounter peer dependency warnings with React 19, run `npm install --legacy-peer-deps`)*

### 3. Setup Environment Variables
Create a `.env` file in this folder:

```bash
# On Windows PowerShell:
Copy-Item .env.example .env

# On Linux / macOS / Git Bash:
cp .env.example .env
```

Open `.env` and set your deployed smart contract address:
```env
REACT_APP_CONTRACT_ADDRESS=0xYourContractAddressHere
```

> **Note:** If you haven't deployed the smart contract yet, follow [Step 3 in the main README](../README.md#step-3-deploy-your-own-smart-contract) to deploy [`contract.sol`](../contract.sol) via Remix IDE in under 2 minutes.

### 4. Run Development Server
```bash
npm start
```
The application will launch at [http://localhost:3000](http://localhost:3000).

---

## 🛠 Available Scripts

- `npm start`: Runs the app in development mode at `http://localhost:3000` with hot reloading.
- `npm run build`: Bundles production-optimized static assets into the `build/` directory for deployment on Vercel, Netlify, or GitHub Pages.

---

## 📁 Key File Structure

- `src/App.js` — Core application component containing Web3 provider setup, contract ABI, event handlers, and UI markup.
- `src/App.css` — Modern glassmorphism styling and design tokens.
- `public/index.html` — HTML shell, metadata, and browser tab title.
- `.env` — Local environment variables (git-ignored for security).
