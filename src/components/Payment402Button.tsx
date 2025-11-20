import React from 'react';
import { use402Protocol, Payment402Options } from '../hooks/use402Protocol';

interface Payment402ButtonProps {
  coinbaseApiKey?: string;
  paymentOptions: Payment402Options;
  children: React.ReactNode;
  onSuccess?: (result: any) => void;
  onError?: (error: string) => void;
  className?: string;
  disabled?: boolean;
  showMethodSelector?: boolean;
}

export const Payment402Button: React.FC<Payment402ButtonProps> = ({
  coinbaseApiKey,
  paymentOptions,
  children,
  onSuccess,
  onError,
  className = '',
  disabled = false,
  showMethodSelector = false
}) => {
  const {
    initiate402Payment,
    currentMethod,
    switchMethod,
    availableMethods,
    isProcessing
  } = use402Protocol({
    coinbaseApiKey,
    onPaymentSuccess: onSuccess,
    onPaymentError: onError
  });

  const handlePayment = async () => {
    await initiate402Payment({
      ...paymentOptions,
      coinbaseApiKey
    });
  };

  return (
    <div className={className}>
      {/* Method Selector */}
      {showMethodSelector && availableMethods.length > 1 && (
        <div className="mb-3">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method:
          </label>
          <div className="flex gap-2">
            {availableMethods.map((method) => (
              <button
                key={method}
                onClick={() => switchMethod(method)}
                className={`px-3 py-1 rounded text-sm font-medium transition-colors ${
                  currentMethod === method
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                disabled={isProcessing}
              >
                {method === 'coinbase' ? 'Coinbase' : 'Native Crypto'}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Payment Button */}
      <button
        onClick={handlePayment}
        disabled={disabled || isProcessing || availableMethods.length === 0}
        className={`
          w-full px-6 py-3 rounded-lg font-medium transition-all duration-200
          ${isProcessing || availableMethods.length === 0
            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
          }
        `}
      >
        {isProcessing ? (
          <span className="flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
            Processing Payment...
          </span>
        ) : (
          <span className="flex items-center justify-center">
            🔒 {children}
          </span>
        )}
      </button>

      {/* Protocol Indicator */}
      <div className="mt-2 text-center">
        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-1"></span>
          402 Protocol Enabled
        </span>
      </div>

      {/* Method Info */}
      {currentMethod && (
        <div className="mt-2 text-xs text-gray-500 text-center">
          Paying with {currentMethod === 'coinbase' ? 'Coinbase Commerce' : 'Native Crypto'}
        </div>
      )}
    </div>
  );
};