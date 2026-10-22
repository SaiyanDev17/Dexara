# Dexara — Decentralized Web3 Marketplace DApp

> A full-stack Web3 marketplace built on Ethereum where users can list, purchase, and transfer digital assets — 100% on-chain, decentralized, with no middlemen.

![License](https://img.shields.io/badge/license-MIT-purple)
![Solidity](https://img.shields.io/badge/Solidity-^0.8.0-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![ethers.js](https://img.shields.io/badge/ethers.js-5.7-green)
![Network](https://img.shields.io/badge/Network-Sepolia%20Testnet-854dff)
![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen)

---

## 📑 Table of Contents

- [Overview](#-overview)
- [Project Architecture](#-project-architecture)
- [Prerequisites](#-prerequisites)
- [Step-by-Step Setup Guide (Make It Your Own)](#-step-by-step-setup-guide-make-it-your-own)
  - [Step 1: Fork & Clone the Repository](#step-1-fork--clone-the-repository)
  - [Step 2: Get Free Sepolia Testnet ETH](#step-2-get-free-sepolia-testnet-eth)
  - [Step 3: Deploy Your Own Smart Contract](#step-3-deploy-your-own-smart-contract)
  - [Step 4: Configure Frontend Environment Variables](#step-4-configure-frontend-environment-variables)
  - [Step 5: Install Frontend Dependencies](#step-5-install-frontend-dependencies)
  - [Step 6: Run the DApp Locally](#step-6-run-the-dapp-locally)
  - [Step 7: Test the End-to-End User Flow](#step-7-test-the-end-to-end-user-flow)
- [🎨 Customizing the Project as Your Own](#-customizing-the-project-as-your-own)
  - [1. Rebranding (Name & Metadata)](#1-rebranding-name--metadata)
  - [2. Styling & Theme Colors](#2-styling--theme-colors)
  - [3. Updating Smart Contract Details](#3-updating-smart-contract-details)
  - [4. Pushing to Your Own GitHub Repository](#4-pushing-to-your-own-github-repository)
- [🌐 Deploying to Production (Free Hosting)](#-deploying-to-production-free-hosting)
- [📄 Smart Contract Details](#-smart-contract-details)
- [🎨 Frontend Architecture](#-frontend-architecture)
- [🧪 Testing & Verification Checklist](#-testing--verification-checklist)
- [❓ Troubleshooting & Common Errors](#-troubleshooting--common-errors)
- [📜 License](#-license)

---

## 💡 Overview

**Dexara** is a complete, production-ready decentralized application (DApp). It allows users to:
- **List items** for sale in Ethereum (ETH) with an on-chain title, description, and price.
- **Buy listed items** using a connected Web3 wallet (MetaMask) with instant ETH transfer to the seller.
- **Transfer items** directly to another Ethereum address with zero platform fees.
- **Filter and search** through items by status (available vs sold), query, or price/date sorting.
- **Track owned items** in a dedicated personal inventory tab.

This repository is designed so that **anyone can clone it, deploy their own contract instance, and run or brand this DApp as their own project**.

---

## 📦 Project Architecture

```
Dexara/
├── contract.sol                 # Solidity Smart Contract (Dexara)
├── README.md                    # Root project documentation & setup guide
└── soliditymarketplace/         # React Frontend Application
    ├── public/
    │   ├── index.html           # HTML template & site metadata
    │   └── favicon.ico          # Application favicon
    ├── src/
    │   ├── App.js               # Primary React component (Web3 logic + UI)
    │   ├── App.css              # Dark glassmorphism design system
    │   └── index.js             # React entry point
    ├── .env.example             # Template for local environment variables
    ├── .env                     # Your local contract address (git-ignored)
    ├── package.json             # NPM dependencies & scripts
    └── package-lock.json
```

---

## 📋 Prerequisites

Before starting, make sure you have the following installed and set up on your machine:

| Tool | Recommended Version | Purpose | Download Link |
|------|---------------------|---------|---------------|
| **Node.js** | v18.x or v20+ (LTS) | JavaScript runtime for React | [nodejs.org](https://nodejs.org/) |
| **npm** | v9+ or v10+ | Package manager (bundled with Node) | Included with Node.js |
| **Git** | Any modern version | Source code control | [git-scm.com](https://git-scm.com/) |
| **MetaMask** | Browser Extension | Web3 Ethereum wallet | [metamask.io](https://metamask.io/) |
| **Web Browser** | Chrome / Brave / Edge / Firefox | DApp testing with MetaMask extension | — |

---

## 🚀 Step-by-Step Setup Guide (Make It Your Own)

Follow these steps sequentially to get your own working copy running on your PC.

### Step 1: Fork & Clone the Repository

If you want to use this project as your own, **fork it** to your GitHub account first.

1. Click the **Fork** button at the top right of the GitHub page.
2. Clone your newly created fork to your local computer:

```bash
# Replace YOUR_USERNAME with your GitHub username
git clone https://github.com/YOUR_USERNAME/Dexara.git
cd Dexara
```

> **Alternative (Clone directly):**
> If you clone directly without forking:
> ```bash
> git clone https://github.com/SaiyanDev17/Dexara.git
> cd Dexara
> ```

---

### Step 2: Get Free Sepolia Testnet ETH

The smart contract deploys to Ethereum's **Sepolia Testnet**. You will need a small amount of test ETH (free) to deploy the contract and test transactions.

1. Open your **MetaMask** extension.
2. In the top-left network dropdown, enable "Show test networks" and select **Sepolia**.
3. Copy your wallet address (`0x...`).
4. Request free Sepolia ETH from any of these faucets:
   - [Google Cloud Web3 Sepolia Faucet](https://cloud.google.com/application/web3/faucet/ethereum/sepolia) (Fast, no social login)
   - [Alchemy Sepolia Faucet](https://www.alchemy.com/faucets/ethereum-sepolia) (Requires free Alchemy account)
   - [QuickNode Sepolia Faucet](https://faucet.quicknode.com/ethereum/sepolia)
   - [Sepolia PoW Faucet](https://sepolia-faucet.pk910.de/) (Proof-of-work, no account needed)

---

### Step 3: Deploy Your Own Smart Contract

To make the marketplace completely yours, you should deploy your own smart contract instance. This gives you a fresh contract where you are the initial user.

We recommend using **Remix IDE** (no local compiler installation needed):

1. Open **[Remix Ethereum IDE](https://remix.ethereum.org/)** in your browser.
2. In the left sidebar, click the **File Explorer** icon.
3. Under the `contracts` folder, click the **New File** icon and name it `Dexara.sol`.
4. Open [`contract.sol`](./contract.sol) from this repository, copy its entire contents, and paste them into `Dexara.sol` in Remix.
5. In Remix's left sidebar, click the **Solidity Compiler** icon (3rd icon down):
   - Set the compiler version to `0.8.20` (or any `0.8.x`).
   - Click **Compile Dexara.sol**.
   - Ensure a green checkmark appears on the compiler icon.
6. Click the **Deploy & Run Transactions** icon (4th icon down):
   - In the **Environment** dropdown, select **`Injected Provider - MetaMask`**.
   - MetaMask will open asking to connect. Select your account and connect.
   - Confirm that the network underneath says **Sepolia (11155111)**.
   - In the **Contract** dropdown, make sure **`Dexara - Dexara.sol`** is selected.
   - Click the orange **Deploy** button.
7. Confirm the transaction in MetaMask and wait 5–15 seconds for it to be mined.
8. Under **Deployed Contracts** at the bottom of the left sidebar, expand your contract and click the **Copy** icon next to the deployed address (e.g. `0x1F9c...21e30`).

> 📌 **Keep this address handy!** You will need it in the next step.

---

### Step 4: Configure Frontend Environment Variables

The React frontend needs to know your deployed contract address.

1. Navigate into the frontend folder:
   ```bash
   cd soliditymarketplace
   ```

2. Create your `.env` configuration file from the template:
   - **On Linux / macOS / Git Bash:**
     ```bash
     cp .env.example .env
     ```
   - **On Windows PowerShell:**
     ```powershell
     Copy-Item .env.example .env
     ```
   - **On Windows Command Prompt:**
     ```cmd
     copy .env.example .env
     ```

3. Open `.env` in your text editor (VS Code, Notepad, etc.) and replace the placeholder with your deployed address:
   ```env
   REACT_APP_CONTRACT_ADDRESS=0xYourDeployedContractAddressHere
   ```

> ⚠️ **Important Rules for `.env`:**
> - Do **not** wrap the address in quotes (`" "` or `' '`).
> - Make sure there are no trailing spaces or extra characters.
> - Whenever you change `.env`, you must restart the React server (`Ctrl + C` then `npm start`).

---

### Step 5: Install Frontend Dependencies

Inside the `soliditymarketplace` directory, run:

```bash
npm install
```

> 💡 **Troubleshooting Tip:** If you see any peer dependency warnings on newer Node/React versions, run:
> ```bash
> npm install --legacy-peer-deps
> ```

---

### Step 6: Run the DApp Locally

Start the React development server:

```bash
npm start
```

- Your browser should automatically open `http://localhost:3000`.
- If it does not open automatically, visit **[http://localhost:3000](http://localhost:3000)** manually.

---

### Step 7: Test the End-to-End User Flow

To thoroughly verify that your setup works:

1. **Connect Wallet:**
   - Click **Connect Wallet** in the top right navbar.
   - Approve the connection in MetaMask.
   - Verify that your shortened address appears in the navbar.
2. **Network Check:**
   - Ensure MetaMask is on **Sepolia**. If you are on another network (e.g. Mainnet), Dexara displays a banner with a 1-click **"Switch to Sepolia"** button.
3. **List an Item (Seller Action):**
   - In the **"List an Item"** form on the left, enter:
     - Name: `Neon Cyber Blade`
     - Price (ETH): `0.001`
     - Description: `Legendary digital collectible on Sepolia testnet.`
   - Click **List Item**.
   - Confirm the transaction in MetaMask.
   - Once mined, a success toast notification appears, and the item will be displayed under **Marketplace**.
4. **Buy the Item (Buyer Action):**
   - In MetaMask, create or switch to a **second account** (Account 2) with Sepolia ETH.
   - In the Dexara navbar, switch to Account 2.
   - Find the listed item and click **Buy Now (0.001 ETH)**.
   - Confirm the transaction.
   - The card status will change to **"Sold"**.
5. **Check Ownership:**
   - Click the **"My Items"** tab.
   - The purchased item will appear in your personal collection!
6. **Transfer an Item:**
   - Under **"My Items"**, click **Transfer**.
   - Enter another Ethereum address and confirm.
   - The item will be transferred on-chain to the recipient address.

---

## 🎨 Customizing the Project as Your Own

If you want to brand and publish this as your own personal portfolio piece or Web3 project:

### 1. Rebranding (Name & Metadata)

- **Application Title & Branding (`soliditymarketplace/src/App.js`):**
  - Line ~480: Change the navbar brand text `Dexara` to your project name.
  - Line ~540: Change hero heading `Discover & Trade Digital Assets` and subheader text.
- **Browser Tab Title & Meta (`soliditymarketplace/public/index.html`):**
  - Change `<title>Dexara — Decentralized Marketplace</title>` to your custom title.
  - Update the `<meta name="description" ...>` with your project's description.
- **Package Details (`soliditymarketplace/package.json`):**
  - Update `"name": "my-marketplace"`, `"author"`, and `"version"`.

### 2. Styling & Theme Colors

All design tokens are defined as CSS variables at the top of [`soliditymarketplace/src/App.css`](./soliditymarketplace/src/App.css#L1-L30):

```css
:root {
  --bg: #09090f;           /* Main background color */
  --bg2: #0f0f1c;          /* Card / elevated surface */
  --p1: #6c61d2;           /* Primary accent (buttons, glowing borders) */
  --p3: #c47aa0;           /* Secondary accent / gradients */
  --c1: #5bbfb8;           /* Cyan / teal highlight */
  --g1: #5bb897;           /* Success indicator */
  --r1: #c4626a;           /* Error indicator */
  --tx1: #edeaf8;          /* Primary text */
  --tx2: #8a88a8;          /* Secondary text */
}
```

Change these hexadecimal colors to give your marketplace a unique palette (e.g. emerald, cyber neon, or minimalist monochrome).

### 3. Updating Smart Contract Details

Open [`contract.sol`](./contract.sol) and customize:
- Line 4: Change `@title` and `@author` to your name.
- Add any extra logic (e.g., royalty fees, item categories, or listing cancelation) if desired.
- Remember: Whenever you edit the Solidity contract, recompile in Remix, redeploy to Sepolia, and update `REACT_APP_CONTRACT_ADDRESS` in `.env`.

### 4. Pushing to Your Own GitHub Repository

If you cloned without forking and want to host this in your own new GitHub repo:

```bash
# 1. Rename existing origin remote or set your new repo URL:
git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git

# 2. Stage and commit your customizations:
git add .
git commit -m "feat: customize branding, deploy contract, and configure app"

# 3. Push to your main branch:
git push -u origin main
```

---

## 🌐 Deploying to Production (Free Hosting)

You can deploy the frontend for free using **Vercel** or **Netlify**:

### Deploy with Vercel (Recommended)

1. Push your code to your GitHub repository.
2. Sign up or log in to [Vercel](https://vercel.com/).
3. Click **Add New Project** and import your GitHub repository.
4. Set the **Root Directory** to `soliditymarketplace`.
5. Under **Environment Variables**, add:
   - Key: `REACT_APP_CONTRACT_ADDRESS`
   - Value: `0xYourDeployedContractAddressHere`
6. Click **Deploy**. Vercel will give you a live production URL (`https://your-project.vercel.app`).

---

## 📄 Smart Contract Details

The smart contract [`contract.sol`](./contract.sol) provides complete on-chain marketplace logic:

### Data Structures & State

```solidity
struct Item {
    uint id;              // Auto-incrementing unique identifier
    string name;          // Item name
    string description;   // Item description / metadata
    uint price;           // Price in wei (1 ETH = 10^18 wei)
    address seller;       // Original creator / lister
    address owner;        // Current owner
    bool isSold;          // Availability status
}

uint public itemCount = 0;
mapping(uint => Item) public items;
mapping(address => uint[]) public ownedItems;
```

### Core Functions

| Function | Modifiers | Description |
|----------|-----------|-------------|
| `listItem(name, description, price)` | `public` | Creates a new marketplace listing; emits `ItemListed` |
| `purchaseItem(id)` | `public payable` | Transfers exact ETH to seller and reassigns ownership; emits `ItemPurchased` |
| `transferItem(id, to)` | `public` | Transfers item ownership to another address; emits `ItemTransferred` |
| `getItemsByOwner(owner)` | `public view` | Returns an array of item IDs owned by a specific address |
| `items(id)` | `public view` | Returns the complete `Item` struct for a given ID |
| `itemCount()` | `public view` | Returns total number of items created |

### Security Safeguards

- **Reentrancy Protection:** Direct ETH transfer via `(bool sent, ) = payable(item.seller).call{value: msg.value}("")` before status changes or with reentrancy-safe patterns.
- **Price Enforcement:** Strict check `require(msg.value == item.price, "Incorrect price sent")`.
- **Self-Purchase Prevention:** Sellers cannot buy their own listings.
- **Ownership Validation:** Only the current owner can initiate item transfers.
- **Zero-Address Guard:** Prevents burning items by transferring to `address(0)`.

---

## 🎨 Frontend Architecture

The frontend is built with React 19 and communicates with Ethereum via `ethers.js` (v5.7.1).

### State Management Overview

| State Variable | Type | Description |
|----------------|------|-------------|
| `provider` | `Web3Provider` | ethers.js provider wrapped around `window.ethereum` |
| `contract` | `ethers.Contract` | Read/write contract instance connected with Signer |
| `account` | `string` | Currently active wallet address |
| `allAccounts` | `string[]` | All permitted MetaMask accounts (multi-account switch) |
| `items` | `Item[]` | All listed items fetched from contract |
| `ownedItemIds` | `number[]` | IDs belonging to current active account |
| `wrongNetwork` | `boolean` | Flag set to `true` if chainId is not `11155111` (Sepolia) |
| `activeTab` | `string` | Current view: `"marketplace"` or `"owned"` |

---

## 🧪 Testing & Verification Checklist

Before presenting your project or submitting it:

- [ ] Node.js v18+ and npm installed on your PC
- [ ] Contract compiled and deployed on Sepolia via Remix
- [ ] Contract address correctly pasted in `soliditymarketplace/.env`
- [ ] React dev server restarted after `.env` creation
- [ ] MetaMask connects when clicking "Connect Wallet"
- [ ] Network banner alerts if switched away from Sepolia
- [ ] Successfully listed an item and received MetaMask confirmation
- [ ] Switched to Account 2 and successfully purchased the listed item
- [ ] Item shows under "My Items" for Account 2
- [ ] Transferred item to another address and verified ownership change
- [ ] Search bar filters items dynamically in real time
- [ ] "Available Only" checkbox hides sold items

---

## ❓ Troubleshooting & Common Errors

### 1. "Contract call failed / Items not showing up"
- **Cause:** `REACT_APP_CONTRACT_ADDRESS` is either missing, incorrect, or from an undeployed address.
- **Fix:** Verify your `.env` file exists inside `soliditymarketplace/` (not in the root), verify the address matches your Remix deployed address, and restart `npm start`.

### 2. "Wrong Network" Banner Won't Disappear
- **Cause:** MetaMask is connected to Ethereum Mainnet, Goerli, Localhost, or another network.
- **Fix:** Click the **"Switch to Sepolia"** button in the banner, or open MetaMask manually and choose Sepolia.

### 3. "Cannot purchase own item"
- **Cause:** You are connected with the same wallet account that listed the item.
- **Fix:** In MetaMask, switch to a different account (create one via MetaMask profile icon > "Add account"). Then reconnect with the second account to buy the item.

### 4. "npm : File ... cannot be loaded because running scripts is disabled on this system" (Windows PowerShell)
- **Cause:** PowerShell script execution policy restriction.
- **Fix:** Open PowerShell as Administrator and run:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```

### 5. "Transaction rejected / Out of gas"
- **Cause:** Insufficient testnet ETH in your wallet to cover gas costs.
- **Fix:** Visit one of the free faucets in [Step 2](#step-2-get-free-sepolia-testnet-eth) and request test ETH.

---

## 📜 License

This project is licensed under the [MIT License](./soliditymarketplace/LICENSE). You are free to use, modify, distribute, and build upon it for commercial or educational purposes.

---

## 🤝 Support & Contribution

If you find this project helpful:
- ⭐ Star the repository on GitHub!
- 🍴 Fork it and build your own decentralized applications.
- 🐛 Found a bug or have an idea? Open an issue or submit a pull request!