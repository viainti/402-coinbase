'use client';

import { useState, useEffect } from 'react';
import { useWalletContext } from './WalletProvider';

interface WalletInfo {
  type: string;
  name: string;
  icon: string;
  chains: string[];
  installed: boolean;
}

export default function WalletSection() {
  const [mounted, setMounted] = useState(false);
  const walletContext = useWalletContext();
  const { connectedWallet, getAvailableWallets } = walletContext;
  const [availableWallets, setAvailableWallets] = useState<WalletInfo[]>([]);
  const [connectingWallet, setConnectingWallet] = useState<string | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('0.01');
  const [selectedChain, setSelectedChain] = useState('ethereum');

  useEffect(() => {
    setMounted(true);
    // Get available wallets after mount
    const wallets = getAvailableWallets();
    setAvailableWallets(wallets);
  }, [getAvailableWallets]);

  const connectWallet = async (walletType: string) => {
    setConnectingWallet(walletType);
    try {
      if (walletType === 'metamask' || walletType === 'trust' || walletType === 'coinbase') {
        // EVM wallet connection
        await walletContext.connectEVM(walletType);
        if (walletContext.evmWallet) {
          alert(`Successfully connected to ${walletType}!\nAddress: ${walletContext.evmWallet.address}\nNetwork: ${walletContext.evmWallet.chainId}\nBalance: ${walletContext.evmWallet.balance} ETH`);
        }
      } else if (walletType === 'phantom' || walletType === 'solflare') {
        // Solana wallet connection
        await walletContext.connectSolana(walletType);
        alert(`Solana wallet connection initiated. Please approve in your wallet.`);
      } else {
        // Mock connection for demo
        await new Promise(resolve => setTimeout(resolve, 2000));
        const mockWallet = {
          walletType,
          address: `0x${Math.random().toString(16).substr(2, 40)}`,
          chainId: selectedChain,
          balance: '1.5'
        };
        console.log('Mock connected to wallet:', mockWallet);
        alert(`Successfully connected to ${walletType}!\nAddress: ${mockWallet.address}\nNetwork: ${mockWallet.chainId}`);
      }
    } catch (error: any) {
      alert(`Failed to connect to ${walletType}: ${error.message || error}`);
    } finally {
      setConnectingWallet(null);
    }
  };

  const simulatePayment = async () => {
    const activeWallet = walletContext.evmWallet;

    if (!activeWallet) {
      alert('Please connect a wallet first');
      return;
    }

    try {
      alert(`🚀 Simulating blockchain payment...\n\n📤 From: ${activeWallet.address}\n📥 To: Viainti Payment Receiver\n💰 Amount: ${paymentAmount} ${selectedChain.toUpperCase()}\n🌐 Network: ${selectedChain}\n\n⚠️ This is a simulation - no real transaction will occur.`);

      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate transaction hash
      const txHash = `0x${Math.random().toString(16).substr(2, 64)}`;

      alert(`✅ Payment simulation successful!\n\n🔗 Transaction Hash: ${txHash}\n⏱️ Status: Confirmed\n💡 Gas Used: ~21,000\n\nIn production, this would:\n• Submit transaction to ${selectedChain} network\n• Wait for block confirmation\n• Update payment status\n• Trigger success callbacks`);

    } catch (error: any) {
      alert(`❌ Payment simulation failed: ${error.message || error}`);
    }
  };

  if (!mounted) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex items-center mb-6">
          <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-4">
            <span className="text-white text-lg">🔗</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Wallet Integration</h2>
            <p className="text-gray-600">Connect blockchain wallets for native crypto payments</p>
          </div>
        </div>
        <div className="text-center py-8">
          <div className="animate-pulse bg-gray-200 h-4 rounded w-3/4 mx-auto mb-2"></div>
          <div className="animate-pulse bg-gray-200 h-4 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
      <div className="flex items-center mb-6">
        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-4">
          <span className="text-white text-lg">🔗</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Wallet Integration</h2>
          <p className="text-gray-600">Connect blockchain wallets for native crypto payments</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Wallet Connection */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Connect Wallet</h3>
          <div className="space-y-3">
            {availableWallets.map((wallet) => (
              <div key={wallet.type} className="p-3 bg-white rounded-md border">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center">
                    <span className="text-2xl mr-3">{wallet.icon}</span>
                    <div>
                      <p className="font-medium text-gray-900">{wallet.name}</p>
                      <p className="text-sm text-gray-600">{wallet.chains.join(', ')}</p>
                    </div>
                  </div>
                  <span className="text-green-600 text-sm">Detected</span>
                </div>
                <button
                  onClick={() => connectWallet(wallet.type)}
                  disabled={connectingWallet === wallet.type}
                  className={`w-full py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    connectingWallet === wallet.type
                      ? 'bg-gray-400 text-white cursor-not-allowed'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {connectingWallet === wallet.type ? 'Connecting...' : 'Connect'}
                </button>
              </div>
            ))}
            {availableWallets.length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <div className="text-4xl mb-2">🔍</div>
                <p>No wallets detected</p>
                <p className="text-sm">Install MetaMask or another Web3 wallet</p>
              </div>
            )}
          </div>
        </div>

        {/* Payment Simulation */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Simulation</h3>

          {connectedWallet ? (
            <div className="space-y-4">
              <div className="p-3 bg-green-50 border border-green-200 rounded-md">
                <div className="flex items-center">
                  <span className="text-green-600 mr-2">✅</span>
                  <span className="text-green-800 font-medium">Wallet Connected</span>
                </div>
                <p className="text-green-700 text-sm mt-1">
                  {connectedWallet.walletType} • {connectedWallet.chainId}
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount ({selectedChain.toUpperCase()})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0.01"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Network
                  </label>
                  <select
                    value={selectedChain}
                    onChange={(e) => setSelectedChain(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="ethereum">Ethereum (ETH)</option>
                    <option value="polygon">Polygon (MATIC)</option>
                    <option value="bsc">BSC (BNB)</option>
                    <option value="solana">Solana (SOL)</option>
                  </select>
                </div>

                <button
                  onClick={simulatePayment}
                  className="w-full bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200"
                >
                  🚀 Simulate Payment
                </button>
              </div>

              <div className="text-xs text-gray-500 bg-yellow-50 p-3 rounded-md border border-yellow-200">
                <strong>Demo Notice:</strong> This simulates a real blockchain payment.
                No actual transaction occurs. In production, this would send a real transaction to the network.
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">🔐</div>
              <p className="font-medium">Connect a wallet to simulate payments</p>
              <p className="text-sm mt-1">Choose a wallet from the left panel</p>
            </div>
          )}
        </div>

        {/* Connection Status */}
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Connection Status</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-white rounded-md">
              <span className="text-gray-600">Wallets Detected:</span>
              <span className="font-bold text-green-600">{availableWallets.length}</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-md">
              <span className="text-gray-600">EVM Status:</span>
              <span className={`font-bold ${walletContext.evmWallet ? 'text-green-600' : 'text-red-600'}`}>
                {walletContext.evmWallet ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-md">
              <span className="text-gray-600">Solana Status:</span>
              <span className="font-bold text-orange-600">Coming Soon</span>
            </div>

            {walletContext.evmWallet && (
              <>
                <div className="flex justify-between items-center p-3 bg-white rounded-md">
                  <span className="text-gray-600">Wallet:</span>
                  <span className="font-bold text-gray-900">MetaMask</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-md">
                  <span className="text-gray-600">Network:</span>
                  <span className="font-bold text-gray-900">
                    {walletContext.evmWallet.chainId === 1 ? 'Ethereum Mainnet' :
                     walletContext.evmWallet.chainId === 137 ? 'Polygon' :
                     walletContext.evmWallet.chainId === 56 ? 'BSC' :
                     `Chain ${walletContext.evmWallet.chainId}`}
                  </span>
                </div>
                <div className="flex justify-between items-center p-3 bg-white rounded-md">
                  <span className="text-gray-600">Balance:</span>
                  <span className="font-bold text-green-600">{walletContext.evmWallet.balance} ETH</span>
                </div>
                <div className="p-3 bg-white rounded-md">
                  <span className="text-gray-600 text-sm">Address:</span>
                  <div className="font-mono text-xs text-gray-900 mt-1 break-all">
                    {walletContext.evmWallet.address}
                  </div>
                </div>
              </>
            )}

            {walletContext.isConnecting && (
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-md">
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                  <span className="text-blue-800 text-sm">Connecting wallet...</span>
                </div>
              </div>
            )}

            {walletContext.error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <span className="text-red-800 text-sm">❌ {walletContext.error}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <span className="text-blue-600 text-lg">ℹ️</span>
          </div>
          <div className="ml-3">
            <h4 className="text-blue-800 font-medium">Native Crypto Payments</h4>
            <p className="text-blue-700 text-sm mt-1">
              Direct blockchain transactions with wallet integration. No API keys required.
              Supports MetaMask, Phantom, Solflare, Trust, Coinbase, Brave, and Opera wallets.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}