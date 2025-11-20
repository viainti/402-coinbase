import { useRouter } from 'next/router';

export default function Cancel() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="card text-center">
          <div className="mb-6">
            <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl text-white">⚠️</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-yellow-600 mb-4">Payment Cancelled</h1>
          <p className="text-gray-600 mb-2">The payment was cancelled. No charges were made.</p>
          <p className="text-gray-600 mb-6">You can try again when you're ready.</p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => router.push('/')}
              className="btn-primary flex-1"
            >
              Try Again
            </button>

            <button
              onClick={() => router.back()}
              className="btn-secondary flex-1"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}