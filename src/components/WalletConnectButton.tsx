import React, { useState } from 'react';
import { useWallet, WalletType, WalletInfo } from '../hooks/useWallet';

interface WalletConnectButtonProps {
  onConnect?: (wallet: any) => void;
  onDisconnect?: () => void;
  className?: string;
  showWalletList?: boolean;
}

export const WalletConnectButton: React.FC<WalletConnectButtonProps> = ({
  onConnect,
  onDisconnect,
  className = '',
  showWalletList = true
}) => {
  const { connectedWallet, isConnecting, error, getAvailableWallets, connect, disconnect } = useWallet();
  const [showWalletSelector, setShowWalletSelector] = useState(false);

  const availableWallets = getAvailableWallets();

  const handleConnect = async (walletType: WalletType) => {
    try {
      await connect(walletType);
      setShowWalletSelector(false);
      onConnect?.(connectedWallet);
    } catch (err) {
      console.error('Connection failed:', err);
    }
  };

  const handleDisconnect = () => {
    disconnect();
    onDisconnect?.();
  };

  if (connectedWallet) {
    return (
      <div className={`flex items-center space-x-3 ${className}`}>
        <div className="flex items-center space-x-2 bg-green-100 text-green-800 px-3 py-2 rounded-lg">
          <span className="text-sm font-medium">
            {connectedWallet.address.slice(0, 6)}...{connectedWallet.address.slice(-4)}
          </span>
          <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        </div>
        <button
          onClick={handleDisconnect}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors"
        >
          Disconnect
        </button>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      {showWalletList && availableWallets.length > 1 ? (
        <>
          <button
            onClick={() => setShowWalletSelector(!showWalletSelector)}
            disabled={isConnecting}
            className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <span>{isConnecting ? 'Connecting...' : 'Connect Wallet'}</span>
            <span>{showWalletSelector ? '▲' : '▼'}</span>
          </button>

          {showWalletSelector && (
            <div className="absolute top-full mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
              <div className="p-3 border-b border-gray-200">
                <h3 className="font-medium text-gray-900">Choose Wallet</h3>
              </div>
              <div className="max-h-60 overflow-y-auto">
                {availableWallets.map((wallet) => (
                  <button
                    key={wallet.type}
                    onClick={() => handleConnect(wallet.type)}
                    className="w-full flex items-center space-x-3 p-3 hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
                  >
                    <span className="text-xl">{wallet.icon}</span>
                    <div className="text-left">
                      <div className="font-medium text-gray-900">{wallet.name}</div>
                      <div className="text-sm text-gray-500">
                        {wallet.chains.join(', ')}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </>
      ) : (
        <button
          onClick={() => availableWallets.length > 0 && handleConnect(availableWallets[0].type)}
          disabled={isConnecting || availableWallets.length === 0}
          className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          {isConnecting ? 'Connecting...' : availableWallets.length > 0 ? `Connect ${availableWallets[0].name}` : 'No Wallet Found'}
        </button>
      )}

      {error && (
        <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
};