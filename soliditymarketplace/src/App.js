import React, { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import "./App.css";

// ─── ABI for BlockVault contract ───────────────────────────────────────────
const ABI = [
  {
    inputs: [{ internalType: "address", name: "_owner", type: "address" }],
    name: "getItemsByOwner",
    outputs: [{ internalType: "uint256[]", name: "", type: "uint256[]" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "itemCount",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    name: "items",
    outputs: [
      { internalType: "uint256", name: "id", type: "uint256" },
      { internalType: "string", name: "name", type: "string" },
      { internalType: "string", name: "description", type: "string" },
      { internalType: "uint256", name: "price", type: "uint256" },
      { internalType: "address", name: "seller", type: "address" },
      { internalType: "address", name: "owner", type: "address" },
      { internalType: "bool", name: "isSold", type: "bool" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [
      { internalType: "string", name: "_name", type: "string" },
      { internalType: "string", name: "_description", type: "string" },
      { internalType: "uint256", name: "_price", type: "uint256" },
    ],
    name: "listItem",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "address", name: "", type: "address" },
      { internalType: "uint256", name: "", type: "uint256" },
    ],
    name: "ownedItems",
    outputs: [{ internalType: "uint256", name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ internalType: "uint256", name: "_id", type: "uint256" }],
    name: "purchaseItem",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      { internalType: "uint256", name: "_id", type: "uint256" },
      { internalType: "address", name: "_to", type: "address" },
    ],
    name: "transferItem",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
];

const CONTRACT_ADDRESS = process.env.REACT_APP_CONTRACT_ADDRESS;
const SEPOLIA_CHAIN_ID = 11155111; // 0xaa36a7

// ─── Utility ───────────────────────────────────────────────────────────────
const shortAddr = (addr) =>
  addr ? `${addr.slice(0, 6)}…${addr.slice(-4)}` : "";

const ITEM_EMOJIS = ["🎨", "💎", "🚀", "🎭", "🌌", "⚡", "🔮", "🎯", "🏆", "🌊"];
const getEmoji = (id) => ITEM_EMOJIS[Number(id) % ITEM_EMOJIS.length];

// ── Toast system ────────────────────────────────────────────────────────────
let _addToast = null;
function toast(msg, type = "info") {
  if (_addToast) _addToast(msg, type);
}

function ToastContainer() {
  const [toasts, setToasts] = useState([]);
  _addToast = (msg, type) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, msg, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 4500);
  };
  const icons = { success: "✓", error: "✕", info: "ℹ" };
  return (
    <div className="toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.type}`}>
          <span className="toast-icon">{icons[t.type]}</span>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

// ── Item Card ────────────────────────────────────────────────────────────────
function ItemCard({ item, account, onPurchase, onTransfer, isLoading }) {
  const [transferAddr, setTransferAddr] = useState("");
  const [showTransfer, setShowTransfer] = useState(false);
  const isOwner =
    account && item.owner.toLowerCase() === account.toLowerCase();
  const priceEth = ethers.utils.formatEther(item.price);

  return (
    <div className={`item-card ${item.isSold ? "sold" : ""}`}>
      <div className="item-card-banner">
        <span className="card-emoji">{getEmoji(item.id)}</span>
      </div>
      <div className="item-card-body">
        <div className="item-status-row">
          {item.isSold ? (
            <span className="badge badge-sold">Sold</span>
          ) : isOwner ? (
            <span className="badge badge-yours">Yours</span>
          ) : (
            <span className="badge badge-available">Available</span>
          )}
          <span style={{ fontSize: "0.78rem", color: "var(--tx3)" }}>
            #{String(item.id)}
          </span>
        </div>

        <h3 className="item-name">{item.name}</h3>
        {item.description && (
          <p className="item-description">{item.description}</p>
        )}

        <div className="item-price">
          {priceEth} <span>ETH</span>
        </div>

        <div className="item-owner">
          <div className="owner-avatar" />
          <span className="owner-address">{shortAddr(item.owner)}</span>
        </div>

        {/* ── Actions ── */}
        {!item.isSold && (
          <div>
            {isOwner ? (
              <>
                {!showTransfer ? (
                  <div className="item-actions">
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setShowTransfer(true)}
                    >
                      Transfer
                    </button>
                  </div>
                ) : (
                  <div className="transfer-input-row" style={{ marginTop: 12 }}>
                    <input
                      className="form-input"
                      placeholder="Recipient address (0x…)"
                      value={transferAddr}
                      onChange={(e) => setTransferAddr(e.target.value)}
                    />
                    <button
                      className="btn btn-primary btn-sm"
                      disabled={isLoading}
                      onClick={async () => {
                        await onTransfer(item.id, transferAddr);
                        setTransferAddr("");
                        setShowTransfer(false);
                      }}
                    >
                      {isLoading ? <span className="spinner" /> : "Send"}
                    </button>
                    <button
                      className="btn btn-outline btn-sm"
                      onClick={() => setShowTransfer(false)}
                    >
                      ✕
                    </button>
                  </div>
                )}
              </>
            ) : account ? (
              <div className="item-actions">
                <button
                  className="btn btn-primary btn-sm"
                  disabled={isLoading}
                  onClick={() => onPurchase(item.id, priceEth)}
                >
                  {isLoading ? (
                    <>
                      <span className="spinner" /> Buying…
                    </>
                  ) : (
                    <>Buy Now</>
                  )}
                </button>
              </div>
            ) : (
              <div className="item-actions">
                <button className="btn btn-outline btn-sm" disabled>
                  Connect wallet to buy
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [provider, setProvider] = useState(null);
  const [contract, setContract] = useState(null);
  const [account, setAccount] = useState("");
  const [allAccounts, setAllAccounts] = useState([]);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [items, setItems] = useState([]);
  const [ownedItemIds, setOwnedItemIds] = useState([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isTxLoading, setIsTxLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("marketplace");
  const [wrongNetwork, setWrongNetwork] = useState(false);

  // List-item form
  const [formName, setFormName] = useState("");
  const [formDesc, setFormDesc] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [isListing, setIsListing] = useState(false);

  // Filter state
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [showOnly, setShowOnly] = useState(false); // true = available only

  // ── Web3 init ─────────────────────────────────────────────────────────────
  const initContract = useCallback((signerOrProvider) => {
    const c = new ethers.Contract(CONTRACT_ADDRESS, ABI, signerOrProvider);
    setContract(c);
    return c;
  }, []);

  // ── Switch to Sepolia helper ────────────────────────────────────────────────
  const switchToSepolia = async () => {
    if (typeof window.ethereum === "undefined") {
      toast("MetaMask not found — please install it", "error");
      return;
    }
    toast("Opening MetaMask — please check for a popup…", "info");
    try {
      // First try to switch (works if Sepolia is already in MetaMask)
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0xaa36a7" }],
      });
      toast("Switched to Sepolia ✓", "success");
    } catch (err) {
      // Error 4902 = chain not added yet. Any other code = also try adding.
      try {
        await window.ethereum.request({
          method: "wallet_addEthereumChain",
          params: [{
            chainId: "0xaa36a7",
            chainName: "Sepolia test network",
            nativeCurrency: { name: "Sepolia ETH", symbol: "ETH", decimals: 18 },
            rpcUrls: ["https://rpc.sepolia.org"],
            blockExplorerUrls: ["https://sepolia.etherscan.io"],
          }],
        });
        toast("Sepolia added & switched ✓", "success");
      } catch (addErr) {
        console.error("switchToSepolia error:", addErr);
        if (addErr.code === 4001) {
          toast("Rejected — please approve the network switch in MetaMask", "error");
        } else {
          toast("Could not switch network — please switch manually in MetaMask", "error");
        }
      }
    }
  };

  useEffect(() => {
    const tryConnect = async () => {
      if (typeof window.ethereum === "undefined") return;
      const prov = new ethers.providers.Web3Provider(window.ethereum);
      setProvider(prov);

      // Check network
      const network = await prov.getNetwork();
      if (network.chainId !== SEPOLIA_CHAIN_ID) {
        setWrongNetwork(true);
        return;
      }
      setWrongNetwork(false);

      const accounts = await prov.listAccounts();
      setAllAccounts(accounts);
      if (accounts.length > 0) {
        setAccount(accounts[0]);
        const signer = prov.getSigner();
        initContract(signer);
      } else {
        initContract(prov); // read-only
      }
    };
    tryConnect();
    // eslint-disable-next-line
  }, []);

  // Listen for account + chain changes
  useEffect(() => {
    if (!window.ethereum) return;

    const accountHandler = (accounts) => {
      if (accounts.length === 0) {
        setAccount("");
        toast("Wallet disconnected", "error");
      } else {
        setAccount(accounts[0]);
        if (provider) {
          const signer = provider.getSigner();
          initContract(signer);
        }
        toast("Account switched", "info");
      }
    };

    const chainHandler = (chainIdHex) => {
      const chainId = parseInt(chainIdHex, 16);
      if (chainId !== SEPOLIA_CHAIN_ID) {
        setWrongNetwork(true);
        setContract(null);
        setItems([]);
        setAccount("");
        toast("Wrong network — please switch to Sepolia", "error");
      } else {
        setWrongNetwork(false);
        toast("Switched to Sepolia ✓", "success");
        // Re-init after switch
        window.location.reload();
      }
    };

    window.ethereum.on("accountsChanged", accountHandler);
    window.ethereum.on("chainChanged", chainHandler);
    return () => {
      window.ethereum.removeListener("accountsChanged", accountHandler);
      window.ethereum.removeListener("chainChanged", chainHandler);
    };
  }, [provider, initContract]);

  // ── Load items ────────────────────────────────────────────────────────────
  const loadItems = useCallback(async (c) => {
    const target = c || contract;
    if (!target) return;
    try {
      const count = await target.itemCount();
      const fetched = [];
      for (let i = 1; i <= count; i++) {
        const item = await target.items(i);
        fetched.push(item);
      }
      setItems(fetched);
    } catch (err) {
      console.error("loadItems error:", err);
    }
  }, [contract]);

  const loadOwnedIds = useCallback(async (c, addr) => {
    const target = c || contract;
    if (!target || !addr) return;
    try {
      const ids = await target.getItemsByOwner(addr);
      setOwnedItemIds(ids.map((id) => id.toString()));
    } catch (err) {
      console.error("loadOwnedIds error:", err);
    }
  }, [contract]);

  useEffect(() => {
    if (contract) {
      loadItems(contract);
      if (account) loadOwnedIds(contract, account);
    }
  }, [contract, account, loadItems, loadOwnedIds]);

  // ── Connect wallet ────────────────────────────────────────────────────────
  const connectWallet = async () => {
    if (typeof window.ethereum === "undefined") {
      toast("MetaMask not found — please install it!", "error");
      return;
    }
    setIsConnecting(true);
    try {
      const prov = new ethers.providers.Web3Provider(window.ethereum);
      await prov.send("eth_requestAccounts", []);
      setProvider(prov);
      const signer = prov.getSigner();
      const addr = await signer.getAddress();
      setAccount(addr);
      const allAcc = await prov.listAccounts();
      setAllAccounts(allAcc);
      const c = initContract(signer);
      await loadItems(c);
      await loadOwnedIds(c, addr);
      toast("Wallet connected!", "success");
    } catch (err) {
      toast("Connection failed", "error");
    } finally {
      setIsConnecting(false);
    }
  };

  // ── Switch account (from dropdown) ────────────────────────────────────────
  const switchAccount = async (newAddr) => {
    if (!provider || newAddr === account) { setShowAccountMenu(false); return; }
    try {
      // Ask MetaMask to make this account active
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });
    } catch (e) {
      // User closed the popup — still update view to show that account's data
    }
    // Refresh accounts list after MetaMask interaction
    const refreshed = await provider.listAccounts();
    setAllAccounts(refreshed);
    const active = refreshed[0] || newAddr;
    setAccount(active);
    const signer = provider.getSigner(active);
    const c = initContract(signer);
    await loadItems(c);
    await loadOwnedIds(c, active);
    setShowAccountMenu(false);
    toast(`Switched to ${shortAddr(active)}`, "success");
  };

  // ── List item ─────────────────────────────────────────────────────────────
  const handleList = async () => {
    if (!account) { toast("Connect your wallet first", "error"); return; }
    if (!formName.trim()) { toast("Please enter an item name", "error"); return; }
    if (!formPrice || parseFloat(formPrice) <= 0) { toast("Enter a valid price", "error"); return; }
    setIsListing(true);
    try {
      const tx = await contract.listItem(
        formName.trim(),
        formDesc.trim(),
        ethers.utils.parseEther(formPrice)
      );
      toast("Transaction submitted…", "info");
      await tx.wait();
      toast("Item listed successfully! 🎉", "success");
      setFormName(""); setFormDesc(""); setFormPrice("");
      await loadItems(contract);
      await loadOwnedIds(contract, account);
    } catch (err) {
      console.error(err);
      toast("Failed to list item", "error");
    } finally {
      setIsListing(false);
    }
  };

  // ── Purchase ──────────────────────────────────────────────────────────────
  const handlePurchase = async (id, priceEth) => {
    setIsTxLoading(true);
    try {
      const tx = await contract.purchaseItem(id, {
        value: ethers.utils.parseEther(priceEth),
      });
      toast("Transaction submitted…", "info");
      await tx.wait();
      toast("Purchase successful! 🎉", "success");
      await loadItems(contract);
      await loadOwnedIds(contract, account);
    } catch (err) {
      console.error(err);
      toast("Purchase failed", "error");
    } finally {
      setIsTxLoading(false);
    }
  };

  // ── Transfer ──────────────────────────────────────────────────────────────
  const handleTransfer = async (id, toAddress) => {
    if (!ethers.utils.isAddress(toAddress)) {
      toast("Invalid Ethereum address", "error");
      return;
    }
    setIsTxLoading(true);
    try {
      const tx = await contract.transferItem(id, toAddress);
      toast("Transaction submitted…", "info");
      await tx.wait();
      toast("Transfer successful!", "success");
      await loadItems(contract);
      await loadOwnedIds(contract, account);
    } catch (err) {
      console.error(err);
      toast("Transfer failed", "error");
    } finally {
      setIsTxLoading(false);
    }
  };

  // ── Filtering / sorting ────────────────────────────────────────────────────
  const processedItems = (() => {
    let list = [...items];

    // Tab filter
    if (activeTab === "owned") {
      list = list.filter((item) =>
        ownedItemIds.includes(item.id.toString())
      );
    }

    // Search
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          (item.description && item.description.toLowerCase().includes(q))
      );
    }

    // Available only toggle
    if (showOnly) list = list.filter((item) => !item.isSold);

    // Sort
    if (sortOrder === "price-asc")
      list.sort((a, b) => (a.price.lt(b.price) ? -1 : 1));
    else if (sortOrder === "price-desc")
      list.sort((a, b) => (a.price.gt(b.price) ? -1 : 1));
    else if (sortOrder === "newest")
      list.sort((a, b) => Number(b.id) - Number(a.id));
    else if (sortOrder === "oldest")
      list.sort((a, b) => Number(a.id) - Number(b.id));

    return list;
  })();

  const availableCount = items.filter((i) => !i.isSold).length;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="App">
      {/* floating ambient blob */}
      <div className="blob-extra" />

      {/* ── WRONG NETWORK BANNER ── */}
      {wrongNetwork && (
        <div style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999,
          background: "linear-gradient(90deg, #ff4f6b, #ff8c42)",
          color: "#fff", padding: "12px 24px",
          display: "flex", alignItems: "center", justifyContent: "center", gap: "16px",
          fontSize: "0.9rem", fontWeight: 600, boxShadow: "0 4px 24px rgba(255,79,107,0.4)"
        }}>
          <span>⚠️ Wrong network detected — this app runs on <strong>Sepolia Testnet</strong></span>
          <button
            onClick={switchToSepolia}
            style={{
              background: "#fff", color: "#ff4f6b", border: "none",
              borderRadius: "8px", padding: "6px 16px", fontWeight: 700,
              cursor: "pointer", fontSize: "0.85rem"
            }}
          >
            Switch to Sepolia
          </button>
        </div>
      )}

      {/* ── NAV ── */}
      <nav className="navbar">
        <div className="navbar-brand">
          <div className="logo-icon">⛓</div>
          <span className="brand-name">
            <span className="brand-name-text">Dexara</span>
          </span>
        </div>
        <div className="navbar-right">
          {account ? (
            <div style={{ position: "relative" }}>
              {/* Active account badge — click to open dropdown */}
              <button
                onClick={() => setShowAccountMenu((p) => !p)}
                style={{
                  display: "flex", alignItems: "center", gap: "10px",
                  padding: "7px 14px 7px 10px",
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(0,245,160,0.3)",
                  borderRadius: "999px", cursor: "pointer",
                  color: "var(--green)", fontWeight: 600, fontSize: "0.85rem",
                  fontFamily: "Inter, sans-serif", transition: "all 0.2s"
                }}
              >
                <div style={{
                  width: 22, height: 22, borderRadius: "50%",
                  background: `hsl(${parseInt(account.slice(2, 6), 16) % 360}, 70%, 55%)`,
                  flexShrink: 0
                }} />
                <span style={{ fontFamily: "Space Grotesk, monospace" }}>{shortAddr(account)}</span>
                <span style={{ fontSize: "0.7rem", opacity: 0.7 }}>
                  {showAccountMenu ? "▲" : "▼"}
                </span>
              </button>

              {/* Dropdown */}
              {showAccountMenu && (
                <div style={{
                  position: "absolute", top: "calc(100% + 10px)", right: 0,
                  background: "var(--bg-secondary)", border: "1px solid var(--border)",
                  borderRadius: "var(--radius-md)", minWidth: 260, zIndex: 9000,
                  boxShadow: "0 16px 48px rgba(0,0,0,0.5)",
                  overflow: "hidden"
                }}>
                  {/* Header */}
                  <div style={{
                    padding: "12px 16px", borderBottom: "1px solid var(--border)",
                    fontSize: "0.75rem", color: "var(--text-muted)",
                    textTransform: "uppercase", letterSpacing: "0.5px", fontWeight: 600
                  }}>
                    Connected Accounts
                  </div>

                  {/* Account list */}
                  {allAccounts.length > 0 ? allAccounts.map((addr) => {
                    const isActive = addr.toLowerCase() === account.toLowerCase();
                    const hue = parseInt(addr.slice(2, 6), 16) % 360;
                    return (
                      <button
                        key={addr}
                        onClick={() => switchAccount(addr)}
                        style={{
                          display: "flex", alignItems: "center", gap: "12px",
                          width: "100%", padding: "12px 16px",
                          background: isActive ? "rgba(107,94,255,0.1)" : "transparent",
                          border: "none", cursor: "pointer", textAlign: "left",
                          borderLeft: isActive ? "3px solid var(--purple)" : "3px solid transparent",
                          transition: "background 0.15s"
                        }}
                        onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}
                        onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                      >
                        <div style={{
                          width: 32, height: 32, borderRadius: "50%",
                          background: `hsl(${hue}, 70%, 55%)`,
                          flexShrink: 0, display: "grid", placeItems: "center",
                          fontSize: "0.75rem", color: "#fff", fontWeight: 700
                        }}>
                          {addr.slice(2, 4).toUpperCase()}
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{
                            fontSize: "0.88rem", fontWeight: 600,
                            color: isActive ? "var(--purple-light)" : "var(--text-primary)",
                            fontFamily: "Space Grotesk, monospace"
                          }}>
                            {shortAddr(addr)}
                            {isActive && <span style={{ marginLeft: 8, fontSize: "0.72rem", color: "var(--green)" }}>● Active</span>}
                          </div>
                          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2, fontFamily: "monospace" }}>
                            {addr.toLowerCase()}
                          </div>
                        </div>
                      </button>
                    );
                  }) : (
                    <div style={{ padding: "14px 16px", color: "var(--text-muted)", fontSize: "0.85rem" }}>
                      No other accounts found
                    </div>
                  )}

                  {/* Footer */}
                  <div style={{ padding: "10px 16px", borderTop: "1px solid var(--border)" }}>
                    <button
                      onClick={() => {
                        setShowAccountMenu(false);
                        window.ethereum.request({ method: "wallet_requestPermissions", params: [{ eth_accounts: {} }] });
                      }}
                      style={{
                        width: "100%", padding: "9px", background: "rgba(107,94,255,0.1)",
                        border: "1px solid rgba(107,94,255,0.25)", borderRadius: "var(--radius-sm)",
                        color: "var(--purple-light)", cursor: "pointer", fontSize: "0.85rem",
                        fontWeight: 600, fontFamily: "Inter, sans-serif"
                      }}
                    >
                      ＋ Add / Switch Account in MetaMask
                    </button>
                  </div>
                </div>
              )}

              {/* Click outside to close */}
              {showAccountMenu && (
                <div
                  onClick={() => setShowAccountMenu(false)}
                  style={{ position: "fixed", inset: 0, zIndex: 8999 }}
                />
              )}
            </div>
          ) : (
            <button
              className="btn btn-primary btn-sm"
              onClick={connectWallet}
              disabled={isConnecting}
            >
              {isConnecting ? (
                <><span className="spinner" /> Connecting…</>
              ) : (
                "Connect Wallet"
              )}
            </button>
          )}
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-badge">⚡ Powered by Ethereum</div>
        <h1>
          The decentralized<br />
          <span className="gradient-text">digital marketplace</span>
        </h1>
        <p>
          List, discover, and trade unique digital assets on-chain.
          No middlemen. No fees hidden in fine print. Just you and the blockchain.
        </p>
        <div className="hero-stats">
          <div className="stat">
            <div className="stat-value">{items.length}</div>
            <div className="stat-label">Total Items</div>
          </div>
          <div className="stat">
            <div className="stat-value">{availableCount}</div>
            <div className="stat-label">Available</div>
          </div>
          <div className="stat">
            <div className="stat-value">{items.length - availableCount}</div>
            <div className="stat-label">Sold</div>
          </div>
        </div>
      </section>

      {/* ── LIST ITEM FORM ── */}
      <div className="list-form-section glass-card">
        <div className="section-header">
          <h2 className="section-title">List an <span>Item</span></h2>
        </div>
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">Item Name *</label>
            <input
              className="form-input"
              placeholder="e.g. Cosmic Art #42"
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label className="form-label">Price (ETH) *</label>
            <div className="input-wrapper">
              <input
                className="form-input"
                placeholder="0.05"
                type="number"
                min="0"
                step="0.001"
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
              />
              <span className="input-suffix">ETH</span>
            </div>
          </div>
          <div className="form-group full-width">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              placeholder="Describe your item (optional)…"
              value={formDesc}
              onChange={(e) => setFormDesc(e.target.value)}
            />
          </div>
        </div>
        <button
          className="btn btn-primary"
          onClick={handleList}
          disabled={isListing || !account}
        >
          {isListing ? (
            <><span className="spinner" /> Listing…</>
          ) : (
            "List Item →"
          )}
        </button>
        {!account && (
          <p style={{ marginTop: 12, fontSize: "0.82rem", color: "var(--text-muted)" }}>
            Connect your wallet to list items.
          </p>
        )}
      </div>

      {/* ── TABS ── */}
      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === "marketplace" ? "active" : ""}`}
          onClick={() => setActiveTab("marketplace")}
        >
          Marketplace
        </button>
        <button
          className={`tab-btn ${activeTab === "owned" ? "active" : ""}`}
          onClick={() => setActiveTab("owned")}
        >
          My Items {ownedItemIds.length > 0 && `(${ownedItemIds.length})`}
        </button>
      </div>

      {/* ── FILTER BAR ── */}
      <div className="filter-bar">
        <div className="search-input-wrapper">
          <i className="search-icon">🔍</i>
          <input
            className="search-input"
            placeholder="Search by name or description…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select
          className="filter-select"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
          <option value="price-asc">Price: Low → High</option>
          <option value="price-desc">Price: High → Low</option>
        </select>
        <button
          className={`filter-toggle ${showOnly ? "active" : ""}`}
          onClick={() => setShowOnly((p) => !p)}
        >
          <span className="toggle-dot" />
          Available Only
        </button>
      </div>

      {/* ── ITEM COUNT ── */}
      <div className="section-header">
        <span className="section-title">
          {activeTab === "marketplace" ? "All Listings" : "Your Collection"}
        </span>
        <span className="section-count">{processedItems.length} items</span>
      </div>

      {/* ── GRID ── */}
      <div className="items-grid">
        {processedItems.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">
              {activeTab === "owned" ? "📦" : "🏪"}
            </div>
            <h3>
              {search
                ? "No items match your search"
                : activeTab === "owned"
                  ? "You don't own any items yet"
                  : "No items listed yet"}
            </h3>
            <p>
              {activeTab === "owned"
                ? "Purchase items from the marketplace to see them here."
                : "Be the first to list a digital asset!"}
            </p>
          </div>
        ) : (
          processedItems.map((item) => (
            <ItemCard
              key={item.id.toString()}
              item={item}
              account={account}
              onPurchase={handlePurchase}
              onTransfer={handleTransfer}
              isLoading={isTxLoading}
            />
          ))
        )}
      </div>

      {/* ── TOASTS ── */}
      <ToastContainer />
    </div>
  );
}