import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function Success() {
  const router = useRouter();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    // Simulate payment verification
    const checkPayment = async () => {
      try {
        // In a real app, you would verify the payment_id from the URL
        // and query your backend to confirm the payment
        await new Promise(resolve => setTimeout(resolve, 2000));
        setStatus('success');
      } catch (error) {
        setStatus('error');
      }
    };

    checkPayment();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {status === 'loading' && (
          <div className="card text-center">
            <div className="mb-6">
              <div className="w-16 h-16 border-4 border-coinbase-blue border-t-transparent rounded-full animate-spin mx-auto"></div>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Verifying Payment...</h1>
            <p className="text-gray-600">Please wait while we confirm your payment.</p>
          </div>
        )}

        {status === 'success' && (
          <div className="card text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">✅</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-green-600 mb-4">Payment Successful! 🎉</h1>
            <p className="text-gray-600 mb-2">Your payment has been processed correctly.</p>
            <p className="text-gray-600 mb-6">You now have access to premium content.</p>
            <button
              onClick={() => router.push('/')}
              className="btn-primary w-full"
            >
              Back to Home
            </button>
          </div>
        )}

        {status === 'error' && (
          <div className="card text-center">
            <div className="mb-6">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl text-white">❌</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-red-600 mb-4">Payment Error</h1>
            <p className="text-gray-600 mb-6">There was a problem processing your payment.</p>
            <button
              onClick={() => router.push('/')}
              className="btn-secondary w-full"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}