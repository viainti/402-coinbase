import { useState, useEffect, useCallback } from 'react';

export type WalletType = 'metamask' | 'phantom' | 'solflare' | 'trust' | 'coinbase' | 'brave' | 'opera' | 'generic';

export interface WalletInfo {
  type: WalletType;
  name: string;
  icon: string;
  chains: string[];
  installed: boolean;
}

export interface ConnectedWallet {
  address: string;
  chainId: string;
  walletType: WalletType;
  balance?: string;
}

export const useWallet = () => {
  const [connectedWallet, setConnectedWallet] = useState<ConnectedWallet | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Available wallets
  const wallets: WalletInfo[] = [
    {
      type: 'metamask',
      name: 'MetaMask',
      icon: '🦊',
      chains: ['ethereum', 'polygon', 'bsc', 'avalanche'],
      installed: typeof window !== 'undefined' && !!(window as any).ethereum?.isMetaMask
    },
    {
      type: 'phantom',
      name: 'Phantom',
      icon: '👻',
      chains: ['solana'],
      installed: typeof window !== 'undefined' && !!(window as any).solana?.isPhantom
    },
    {
      type: 'solflare',
      name: 'Solflare',
      icon: '🔥',
      chains: ['solana'],
      installed: typeof window !== 'undefined' && !!(window as any).solflare
    },
    {
      type: 'trust',
      name: 'Trust Wallet',
      icon: '🛡️',
      chains: ['ethereum', 'polygon', 'bsc'],
      installed: typeof window !== 'undefined' && !!(window as any).ethereum?.isTrust
    },
    {
      type: 'coinbase',
      name: 'Coinbase Wallet',
      icon: '📱',
      chains: ['ethereum', 'polygon', 'bsc'],
      installed: typeof window !== 'undefined' && !!(window as any).ethereum?.isCoinbaseWallet
    },
    {
      type: 'brave',
      name: 'Brave Wallet',
      icon: '🦁',
      chains: ['ethereum', 'polygon', 'bsc'],
      installed: typeof window !== 'undefined' && !!(window as any).ethereum?.isBraveWallet
    },
    {
      type: 'opera',
      name: 'Opera Wallet',
      icon: '🎭',
      chains: ['ethereum', 'polygon', 'bsc'],
      installed: typeof window !== 'undefined' && !!(window as any).ethereum?.isOpera
    }
  ];

  // Get available wallets
  const getAvailableWallets = useCallback((): WalletInfo[] => {
    return wallets.filter(wallet => wallet.installed);
  }, [wallets]);

  // Connect to EIP-1193 compatible wallet (MetaMask, Trust, etc.)
  const connectEIP1193Wallet = useCallback(async (walletType: WalletType): Promise<ConnectedWallet> => {
    if (typeof window === 'undefined' || !(window as any).ethereum) {
      throw new Error('Ethereum provider not found');
    }

    const provider = (window as any).ethereum;

    try {
      // Request account access
      const accounts = await provider.request({ method: 'eth_requestAccounts' });
      const address = accounts[0];

      // Get chain ID
      const chainId = await provider.request({ method: 'eth_chainId' });

      return {
        address,
        chainId: `0x${parseInt(chainId).toString(16)}`,
        walletType
      };
    } catch (error: any) {
      if (error.code === 4001) {
        throw new Error('User rejected the connection request');
      } else {
        throw new Error(`Connection failed: ${error.message}`);
      }
    }
  }, []);

  // Connect to Solana wallet (Phantom, Solflare)
  const connectSolanaWallet = useCallback(async (walletType: WalletType): Promise<ConnectedWallet> => {
    if (typeof window === 'undefined') {
      throw new Error('Window not available');
    }

    let provider: any;

    if (walletType === 'phantom' && (window as any).solana?.isPhantom) {
      provider = (window as any).solana;
    } else if (walletType === 'solflare' && (window as any).solflare) {
      provider = (window as any).solflare;
    } else {
      throw new Error(`${walletType} wallet not found`);
    }

    try {
      // Connect to the wallet
      const response = await provider.connect();
      const address = response.publicKey.toString();

      return {
        address,
        chainId: 'solana',
        walletType
      };
    } catch (error: any) {
      throw new Error(`Connection failed: ${error.message}`);
    }
  }, []);

  // Main connect function
  const connect = useCallback(async (walletType: WalletType): Promise<void> => {
    setIsConnecting(true);
    setError(null);

    try {
      let wallet: ConnectedWallet;

      if (['phantom', 'solflare'].includes(walletType)) {
        wallet = await connectSolanaWallet(walletType);
      } else {
        wallet = await connectEIP1193Wallet(walletType);
      }

      setConnectedWallet(wallet);
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setIsConnecting(false);
    }
  }, [connectEIP1193Wallet, connectSolanaWallet]);

  // Disconnect wallet
  const disconnect = useCallback(() => {
    setConnectedWallet(null);
    setError(null);
  }, []);

  // Switch network (EIP-1193)
  const switchNetwork = useCallback(async (chainId: string) => {
    if (!connectedWallet || connectedWallet.walletType === 'phantom' || connectedWallet.walletType === 'solflare') {
      return;
    }

    if (typeof window === 'undefined' || !(window as any).ethereum) {
      throw new Error('Ethereum provider not found');
    }

    try {
      await (window as any).ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId }],
      });
    } catch (error: any) {
      throw new Error(`Network switch failed: ${error.message}`);
    }
  }, [connectedWallet]);

  // Listen for account changes
  useEffect(() => {
    if (typeof window === 'undefined' || !(window as any).ethereum) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnect();
      } else if (connectedWallet) {
        setConnectedWallet({
          ...connectedWallet,
          address: accounts[0]
        });
      }
    };

    const handleChainChanged = (chainId: string) => {
      if (connectedWallet) {
        setConnectedWallet({
          ...connectedWallet,
          chainId
        });
      }
    };

    (window as any).ethereum.on('accountsChanged', handleAccountsChanged);
    (window as any).ethereum.on('chainChanged', handleChainChanged);

    return () => {
      (window as any).ethereum.removeListener('accountsChanged', handleAccountsChanged);
      (window as any).ethereum.removeListener('chainChanged', handleChainChanged);
    };
  }, [connectedWallet, disconnect]);

  return {
    connectedWallet,
    isConnecting,
    error,
    wallets,
    getAvailableWallets,
    connect,
    disconnect,
    switchNetwork
  };
};