/* ============================================
   WORLDBINDER — Wallet Module
   Handles Phantom wallet connection & session
   ============================================ */

const WalletManager = {

  publicKey: null,

  /** Check if Phantom is installed */
  isPhantomInstalled() {
    return window.solana && window.solana.isPhantom;
  },

  /** Connect to Phantom wallet */
  async connect() {
    if (!this.isPhantomInstalled()) {
      window.open('https://phantom.app/', '_blank');
      throw new Error('Phantom wallet not installed');
    }

    try {
      const resp = await window.solana.connect();
      this.publicKey = resp.publicKey.toString();
      sessionStorage.setItem('wb_wallet', this.publicKey);
      return this.publicKey;
    } catch (err) {
      console.error('Wallet connection rejected:', err);
      throw err;
    }
  },

  /** Disconnect wallet */
  async disconnect() {
    if (window.solana && window.solana.isPhantom) {
      await window.solana.disconnect();
    }
    this.publicKey = null;
    sessionStorage.removeItem('wb_wallet');
    sessionStorage.removeItem('wb_player');
  },

  /** Get stored wallet address */
  getStoredWallet() {
    return sessionStorage.getItem('wb_wallet');
  },

  /** Get stored player data */
  getPlayer() {
    const raw = sessionStorage.getItem('wb_player');
    return raw ? JSON.parse(raw) : null;
  },

  /** Save player data */
  savePlayer(data) {
    sessionStorage.setItem('wb_player', JSON.stringify(data));
  },

  /** Check if logged in */
  isLoggedIn() {
    return !!this.getStoredWallet() && !!this.getPlayer();
  }
};
