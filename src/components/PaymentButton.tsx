import React from 'react';
import { PaymentOptions } from '../types';
import { use402Payment } from '../hooks/use402Payment';

interface PaymentButtonProps {
  coinbaseApiKey: string;
  paymentOptions: PaymentOptions;
  children: React.ReactNode;
  onSuccess?: (result: any) => void;
  onError?: (error: string) => void;
  className?: string;
  disabled?: boolean;
}

export const PaymentButton: React.FC<PaymentButtonProps> = ({
  coinbaseApiKey,
  paymentOptions,
  children,
  onSuccess,
  onError,
  className = '',
  disabled = false,
}) => {
  const { initiatePayment, isLoading } = use402Payment({
    coinbaseApiKey,
    onPaymentSuccess: onSuccess,
    onPaymentError: onError,
  });

  const handleClick = () => {
    initiatePayment(paymentOptions);
  };

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={className}
      type="button"
    >
      {isLoading ? 'Procesando...' : children}
    </button>
  );
};