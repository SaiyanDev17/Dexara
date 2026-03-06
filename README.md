# Dexara — Decentralized Marketplace DApp

> A Web3 marketplace built on Ethereum where users can list, purchase, and transfer digital assets — all on-chain, with no middlemen.

![License](https://img.shields.io/badge/license-MIT-purple)
![Solidity](https://img.shields.io/badge/Solidity-^0.8.0-blue)
![React](https://img.shields.io/badge/React-19-61DAFB)
![ethers.js](https://img.shields.io/badge/ethers.js-5.7-green)

---

## 🚀 Features

- **List Items** — Put any digital asset on the marketplace with a name, description, and ETH price
- **Buy Items** — Purchase available items by sending the exact ETH price via MetaMask
- **Transfer Items** — Send items you own to any Ethereum address
- **Search & Filter** — Search by name/description, filter by availability, sort by price or date
- **On-chain Events** — Every action emits a Solidity event (`ItemListed`, `ItemPurchased`, `ItemTransferred`)
- **Wallet Detection** — Auto-detects MetaMask and handles account switches gracefully
- **Dark UI** — Premium dark-mode interface with glassmorphism design

---

## 🛠 Tech Stack

| Layer       | Technology                             |
|-------------|----------------------------------------|
| Smart Contract | Solidity ^0.8.0                     |
| Frontend    | React 19 + ethers.js 5                 |
| Wallet      | MetaMask                               |
| Styling     | Vanilla CSS (dark glassmorphism theme) |

---

## 📦 Project Structure

```
Dexara/
├── contract.sol                 # Dexara Solidity smart contract
└── soliditymarketplace/         # React frontend
    ├── src/
    │   ├── App.js               # Main app (wallet, contract, UI)
    │   └── App.css              # Premium dark theme styles
    ├── .env.example             # Template for environment variables
    └── package.json
```

---

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MetaMask](https://metamask.io/) browser extension

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/Dexara.git
cd Dexara/soliditymarketplace
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up environment
```bash
cp .env.example .env
# Edit .env and paste your deployed contract address
```

### 4. Run locally
```bash
npm start
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📄 Smart Contract

The `Dexara` contract (see [`contract.sol`](./contract.sol)) exposes:

| Function | Description |
|---|---|
| `listItem(name, description, price)` | List a new item on the marketplace |
| `purchaseItem(id)` | Buy an item by sending ETH equal to its price |
| `transferItem(id, to)` | Transfer ownership of your item to another address |
| `getItemsByOwner(address)` | Returns all item IDs owned by an address |

### Events emitted:
- `ItemListed(id, name, description, price, seller)`
- `ItemPurchased(id, name, buyer, price)`
- `ItemTransferred(id, from, to)`

---

## 🔒 Security Notes

- The contract address is stored in `.env` and never hardcoded in source
- Seller cannot purchase their own item
- Price validation enforced on-chain
- Transfer is only allowed by the current owner

---

## 📝 What I Learned

Building this project taught me:
- Writing and deploying Solidity smart contracts
- Connecting a React frontend to a deployed contract using **ethers.js**
- Working with MetaMask in a browser DApp
- Emitting and listening to on-chain events
- Managing wallet account changes reactively

---

## 📜 License

MIT — see [LICENSE](./soliditymarketplace/LICENSE)
