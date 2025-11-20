import React, { useState } from 'react';
import { PaymentButton } from './PaymentButton';
import { PaymentOptions } from '../types';

interface PaymentModalProps {
  coinbaseApiKey: string;
  paymentOptions: PaymentOptions;
  trigger: React.ReactNode;
  children?: React.ReactNode;
  onSuccess?: (result: any) => void;
  onError?: (error: string) => void;
  className?: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  coinbaseApiKey,
  paymentOptions,
  trigger,
  children,
  onSuccess,
  onError,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  const handleSuccess = (result: any) => {
    onSuccess?.(result);
    closeModal();
  };

  const handleError = (error: string) => {
    onError?.(error);
  };

  return (
    <>
      {/* Trigger */}
      <div onClick={openModal} className={className}>
        {trigger}
      </div>

      {/* Modal Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={closeModal}
        >
          {/* Modal Content */}
          <div
            className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">Complete Payment</h2>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600 text-2xl leading-none"
              >
                ×
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {children && (
                <div className="mb-6">
                  {children}
                </div>
              )}

              {/* Payment Summary */}
              <div className="bg-gray-50 p-4 rounded-lg mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Amount:</span>
                  <span className="text-lg font-semibold">
                    {paymentOptions.amount} {paymentOptions.currency}
                  </span>
                </div>
                {paymentOptions.description && (
                  <div className="mt-2">
                    <span className="text-gray-600">Description:</span>
                    <p className="text-sm text-gray-800 mt-1">{paymentOptions.description}</p>
                  </div>
                )}
              </div>

              {/* Payment Button */}
              <PaymentButton
                coinbaseApiKey={coinbaseApiKey}
                paymentOptions={paymentOptions}
                onSuccess={handleSuccess}
                onError={handleError}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200"
              >
                Pay {paymentOptions.amount} {paymentOptions.currency}
              </PaymentButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
};