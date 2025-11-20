import { useState, useCallback } from 'react';
import { PaymentOptions, PaymentResult } from '../types';
import { CoinbasePaymentService } from '../utils/coinbase';

interface Use402PaymentOptions {
  coinbaseApiKey: string;
  onPaymentSuccess?: (result: PaymentResult) => void;
  onPaymentError?: (error: string) => void;
}

export const use402Payment = ({
  coinbaseApiKey,
  onPaymentSuccess,
  onPaymentError,
}: Use402PaymentOptions) => {
  const [isLoading, setIsLoading] = useState(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);

  const coinbaseService = new CoinbasePaymentService(coinbaseApiKey);

  const initiatePayment = useCallback(async (options: PaymentOptions) => {
    setIsLoading(true);
    try {
      const charge = await coinbaseService.createCharge(options);
      setPaymentResult({
        success: true,
        chargeId: charge.id,
        redirectUrl: charge.hosted_url,
      });

      // Redirect to Coinbase hosted checkout
      window.location.href = charge.hosted_url;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      setPaymentResult({
        success: false,
        error: errorMessage,
      });
      onPaymentError?.(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, [coinbaseService, onPaymentError]);

  const handle402Response = useCallback(async (url: string, options: PaymentOptions) => {
    // When a 402 response is detected, automatically initiate payment
    await initiatePayment(options);
  }, [initiatePayment]);

  const checkPaymentStatus = useCallback(async (chargeId: string) => {
    try {
      const charge = await coinbaseService.getCharge(chargeId);
      if (charge.status === 'CONFIRMED') {
        const result: PaymentResult = {
          success: true,
          chargeId,
        };
        setPaymentResult(result);
        onPaymentSuccess?.(result);
        return result;
      }
      return null;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Error checking payment';
      onPaymentError?.(errorMessage);
      return null;
    }
  }, [coinbaseService, onPaymentSuccess, onPaymentError]);

  return {
    initiatePayment,
    handle402Response,
    checkPaymentStatus,
    isLoading,
    paymentResult,
  };
};