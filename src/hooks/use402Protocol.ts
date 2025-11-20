import { useState, useCallback } from 'react';
import { PaymentOptions, PaymentResult } from '../types';
import { use402Payment } from './use402Payment';

export type PaymentMethod = 'coinbase' | 'native';

export interface Payment402Options extends PaymentOptions {
  method?: PaymentMethod;
  coinbaseApiKey?: string;
  // Native payment options would go here when implemented
}

export interface Payment402Result extends PaymentResult {
  method: PaymentMethod;
  protocol: '402';
}

interface Use402ProtocolOptions {
  defaultMethod?: PaymentMethod;
  coinbaseApiKey?: string;
  onPaymentSuccess?: (result: Payment402Result) => void;
  onPaymentError?: (error: string) => void;
  onMethodChange?: (method: PaymentMethod) => void;
}

export const use402Protocol = ({
  defaultMethod = 'coinbase',
  coinbaseApiKey,
  onPaymentSuccess,
  onPaymentError,
  onMethodChange
}: Use402ProtocolOptions) => {
  const [currentMethod, setCurrentMethod] = useState<PaymentMethod>(defaultMethod);
  const [isProcessing, setIsProcessing] = useState(false);

  // Coinbase payment hook
  const coinbasePayment = use402Payment({
    coinbaseApiKey: coinbaseApiKey || '',
    onPaymentSuccess: (result) => {
      const protocolResult: Payment402Result = {
        ...result,
        method: 'coinbase',
        protocol: '402'
      };
      onPaymentSuccess?.(protocolResult);
    },
    onPaymentError
  });

  // Method switching
  const switchMethod = useCallback((method: PaymentMethod) => {
    setCurrentMethod(method);
    onMethodChange?.(method);
  }, [onMethodChange]);

  // Unified payment initiation
  const initiate402Payment = useCallback(async (options: Payment402Options) => {
    const method = options.method || currentMethod;
    setIsProcessing(true);

    try {
      if (method === 'coinbase') {
        if (!coinbaseApiKey) {
          throw new Error('Coinbase API key required for Coinbase payments');
        }
        await coinbasePayment.initiatePayment(options);
      } else if (method === 'native') {
        // Future: Implement native payment logic
        throw new Error('Native payments not yet implemented');
      } else {
        throw new Error(`Unsupported payment method: ${method}`);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Payment failed';
      onPaymentError?.(errorMessage);
    } finally {
      setIsProcessing(false);
    }
  }, [currentMethod, coinbaseApiKey, coinbasePayment, onPaymentError]);

  // Handle 402 responses (protocol core functionality)
  const handle402Response = useCallback(async (url: string, options: Payment402Options) => {
    // When a 402 Payment Required response is detected,
    // automatically initiate payment with the configured method
    console.log('🔒 402 Payment Required detected for:', url);
    await initiate402Payment(options);
  }, [initiate402Payment]);

  // Check payment status across methods
  const checkPaymentStatus = useCallback(async (reference: string, method?: PaymentMethod) => {
    const paymentMethod = method || currentMethod;

    if (paymentMethod === 'coinbase') {
      return await coinbasePayment.checkPaymentStatus(reference);
    } else if (paymentMethod === 'native') {
      // Future: Implement native status checking
      throw new Error('Native payment status checking not yet implemented');
    }

    return null;
  }, [currentMethod, coinbasePayment]);

  // Get available payment methods
  const getAvailableMethods = useCallback((): PaymentMethod[] => {
    const methods: PaymentMethod[] = [];

    if (coinbaseApiKey) {
      methods.push('coinbase');
    }

    // Future: Add native when implemented
    // methods.push('native');

    return methods;
  }, [coinbaseApiKey]);

  return {
    // Core 402 protocol functions
    initiate402Payment,
    handle402Response,
    checkPaymentStatus,

    // Method management
    currentMethod,
    switchMethod,
    availableMethods: getAvailableMethods(),

    // State
    isProcessing: isProcessing || coinbasePayment.isLoading,
    paymentResult: coinbasePayment.paymentResult,

    // Protocol info
    protocol: '402' as const,
    supportedMethods: ['coinbase' as const, 'native' as const]
  };
};