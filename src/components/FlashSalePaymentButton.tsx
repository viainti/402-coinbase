import React, { useState, useEffect } from 'react';
import { PaymentButton } from './PaymentButton';
import { PaymentOptions } from '../types';

interface CountdownConfig {
  endTime: string; // ISO string
  discount?: number; // 0.2 for 20% off
  onExpire?: () => void;
}

interface FlashSalePaymentButtonProps {
  coinbaseApiKey: string;
  paymentOptions: PaymentOptions;
  countdown: CountdownConfig;
  children: React.ReactNode;
  onSuccess?: (result: any) => void;
  onError?: (error: string) => void;
  onTimeUp?: () => void;
  className?: string;
  disabled?: boolean;
}

export const FlashSalePaymentButton: React.FC<FlashSalePaymentButtonProps> = ({
  coinbaseApiKey,
  paymentOptions,
  countdown,
  children,
  onSuccess,
  onError,
  onTimeUp,
  className = '',
  disabled = false,
}) => {
  const [timeLeft, setTimeLeft] = useState<string>('');
  const [isExpired, setIsExpired] = useState(false);
  const [discountedPrice, setDiscountedPrice] = useState<number>(paymentOptions.amount);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const end = new Date(countdown.endTime).getTime();
      const difference = end - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        let timeString = '';
        if (days > 0) timeString += `${days}d `;
        if (hours > 0 || days > 0) timeString += `${hours}h `;
        timeString += `${minutes}m ${seconds}s`;

        setTimeLeft(timeString);

        // Calculate discounted price
        if (countdown.discount) {
          const discount = paymentOptions.amount * countdown.discount;
          setDiscountedPrice(paymentOptions.amount - discount);
        }
      } else {
        setTimeLeft('EXPIRED');
        setIsExpired(true);
        onTimeUp?.();
        countdown.onExpire?.();
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [countdown, paymentOptions.amount, onTimeUp]);

  const finalOptions = {
    ...paymentOptions,
    amount: discountedPrice,
    description: countdown.discount
      ? `${paymentOptions.description} (${Math.round(countdown.discount * 100)}% OFF - Limited Time!)`
      : paymentOptions.description
  };

  return (
    <div className={`relative ${className}`}>
      {/* Countdown Badge */}
      <div className={`absolute -top-3 -right-3 z-10 px-2 py-1 rounded-full text-xs font-bold ${
        isExpired
          ? 'bg-red-500 text-white'
          : 'bg-orange-500 text-white animate-pulse'
      }`}>
        {isExpired ? 'EXPIRED' : timeLeft}
      </div>

      {/* Original Price Strike-through */}
      {countdown.discount && !isExpired && (
        <div className="absolute -top-6 left-0 text-xs text-gray-500 line-through">
          ${paymentOptions.amount}
        </div>
      )}

      <PaymentButton
        coinbaseApiKey={coinbaseApiKey}
        paymentOptions={finalOptions}
        onSuccess={onSuccess}
        onError={onError}
        disabled={disabled || isExpired}
        className={`transition-all duration-300 ${
          isExpired
            ? 'opacity-50 cursor-not-allowed'
            : 'hover:scale-105 shadow-lg'
        }`}
      >
        {isExpired ? 'Sale Ended' : children}
        {countdown.discount && !isExpired && (
          <span className="ml-2 text-sm font-bold text-green-600">
            ${discountedPrice.toFixed(2)}
          </span>
        )}
      </PaymentButton>

      {/* Fire animation for urgency */}
      {!isExpired && (
        <div className="absolute -bottom-1 -right-1 text-orange-500 animate-bounce">
          🔥
        </div>
      )}
    </div>
  );
};