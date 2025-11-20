'use client';

import { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { ethers } from 'ethers';

// Extend window type for ethereum
declare global {
  interface Window {
    ethereum?: any;
    solana?: any;
    solflare?: any;
  }
}
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
  useWallet as useSolanaWallet,
  useConnection
} from '@solana/wallet-adapter-react';
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
} from '@solana/wallet-adapter-wallets';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { clusterApiUrl } from '@solana/web3.js';

type WalletType = 'metamask' | 'phantom' | 'solflare' | 'trust' | 'coinbase' | 'brave' | 'opera' | 'generic';

interface WalletInfo {
  type: WalletType;
  name: string;
  icon: string;
  chains: string[];
  installed: boolean;
}

interface ConnectedWallet {
  address: string;
  chainId: string;
  walletType: string;
  balance?: string;
}

interface WalletContextType {
  // EVM Wallets
  evmWallet: {
    address: string | null;
    chainId: number | null;
    balance: string | null;
    signer: ethers.Signer | null;
  } | null;
  connectEVM: (walletType: string) => Promise<void>;
  disconnectEVM: () => void;

  // Solana Wallets
  solanaWallet: any;
  connectSolana: (walletType: string) => Promise<void>;
  disconnectSolana: () => void;

  // Connected wallet (unified)
  connectedWallet: ConnectedWallet | null;

  // Available wallets
  wallets: WalletInfo[];
  getAvailableWallets: () => WalletInfo[];

  // General
  isConnecting: boolean;
  error: string | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function useWalletContext() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWalletContext must be used within a WalletProvider');
  }
  return context;
}

interface WalletProviderProps {
  children: ReactNode;
}

export function WalletProvider({ children }: WalletProviderProps) {
  // EVM Wallet State
  const [evmWallet, setEvmWallet] = useState<{
    address: string | null;
    chainId: number | null;
    balance: string | null;
    signer: ethers.Signer | null;
  } | null>(null);

  // Connected wallet (unified)
  const [connectedWallet, setConnectedWallet] = useState<ConnectedWallet | null>(null);

  // Connection State
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Update connectedWallet when evmWallet changes
  useEffect(() => {
    if (evmWallet) {
      setConnectedWallet({
        address: evmWallet.address!,
        chainId: evmWallet.chainId!.toString(),
        walletType: 'metamask', // Assuming MetaMask for now
        balance: evmWallet.balance!
      });
    } else {
      setConnectedWallet(null);
    }
  }, [evmWallet]);

  // Solana setup
  const network = WalletAdapterNetwork.Mainnet;
  const endpoint = clusterApiUrl(network);
  const solanaWallets = [
    new PhantomWalletAdapter(),
    new SolflareWalletAdapter(),
  ];

  // Available wallets
  const availableWallets: WalletInfo[] = [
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
    return availableWallets.filter(wallet => wallet.installed);
  }, [availableWallets]);

  // EVM Wallet Functions
  const connectEVM = async (walletType: string) => {
    setIsConnecting(true);
    setError(null);

    try {
      if (!window.ethereum) {
        throw new Error('MetaMask or compatible wallet not found');
      }

      // Request account access
      await window.ethereum.request({ method: 'eth_requestAccounts' });

      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const address = await signer.getAddress();
      const network = await provider.getNetwork();
      const balance = ethers.utils.formatEther(await provider.getBalance(address));

      setEvmWallet({
        address,
        chainId: network.chainId,
        balance,
        signer
      });

    } catch (err: any) {
      setError(err.message || 'Failed to connect wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectEVM = () => {
    setEvmWallet(null);
  };

  // Solana Wallet Component (will be used inside SolanaWalletProvider)
  function SolanaWalletHandler() {
    const { wallet, publicKey, disconnect } = useSolanaWallet();

    useEffect(() => {
      if (publicKey) {
        // Update context with Solana wallet info
        console.log('Solana wallet connected:', publicKey.toString());
      }
    }, [publicKey]);

    return null; // This component just handles the wallet state
  }

  const connectSolana = async (walletType: string) => {
    setIsConnecting(true);
    setError(null);

    try {
      // Solana connection is handled by the SolanaWalletProvider
      // The actual connection happens through the wallet adapters
      console.log('Solana connection initiated');
    } catch (err: any) {
      setError(err.message || 'Failed to connect Solana wallet');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectSolana = () => {
    // Solana disconnect is handled by the wallet adapter
  };

  const contextValue: WalletContextType = {
    evmWallet,
    connectEVM,
    disconnectEVM,
    solanaWallet: null, // Will be updated by SolanaWalletHandler
    connectSolana,
    disconnectSolana,
    connectedWallet,
    wallets: availableWallets,
    getAvailableWallets,
    isConnecting,
    error
  };

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={solanaWallets} autoConnect>
        <WalletContext.Provider value={contextValue}>
          <SolanaWalletHandler />
          {children}
        </WalletContext.Provider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}