import { PaymentButton, use402Payment, useTestPayment } from 'react-next-402-coinbase-payments';
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import WalletSection from '../components/WalletSection';

export default function Home() {
  const [apiKey, setApiKey] = useState('');
  const [selectedCurrency, setSelectedCurrency] = useState('USD');
  const [baseUrl, setBaseUrl] = useState('');
  const [network, setNetwork] = useState<'mainnet' | 'testnet'>('testnet');
  const [cart, setCart] = useState<any[]>([]);

  useEffect(() => {
    setBaseUrl(window.location.origin);
  }, []);

  const currencies = ['USD', 'EUR', 'GBP', 'BTC', 'ETH'];

  // Sample products for the e-commerce demo
  const products = [
    {
      id: 1,
      name: "Premium Web Template",
      description: "Professional React template with TypeScript",
      price: 49,
      image: "🎨",
      category: "Digital Products"
    },
    {
      id: 2,
      name: "API Integration Service",
      description: "Custom API integration for your application",
      price: 199,
      image: "🔧",
      category: "Services"
    },
    {
      id: 3,
      name: "Mobile App Template",
      description: "Cross-platform mobile app starter template",
      price: 79,
      image: "📱",
      category: "Digital Products"
    },
    {
      id: 4,
      name: "Consulting Session",
      description: "1-hour technical consultation and code review",
      price: 150,
      image: "💬",
      category: "Services"
    }
  ];

  const addToCart = (product: any) => {
    setCart(prev => [...prev, { ...product, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId: number) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <img
              src="https://www.viainti.com/images/design-mode/logo-v.png"
              alt="Viainti Logo"
              className="h-12 w-auto"
            />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🛒 Viainti Digital Store
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-6">
            Experience seamless payments with Coinbase Commerce & Native Crypto
          </p>

          {/* Network Selector */}
          <div className="flex justify-center mb-6">
            <div className="bg-white rounded-lg p-1 shadow-sm border">
              <button
                onClick={() => setNetwork('testnet')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  network === 'testnet'
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🧪 Testnet
              </button>
              <button
                onClick={() => setNetwork('mainnet')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  network === 'mainnet'
                    ? 'bg-green-500 text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                🌐 Mainnet
              </button>
            </div>
          </div>

          <div className="flex justify-center space-x-3">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
              💳 Coinbase Commerce
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              🔗 Native Crypto
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
              🔒 402 Protocol
            </span>
          </div>
        </header>

        {/* Shopping Cart & API Config */}
        <div className="grid lg:grid-cols-3 gap-8 mb-8">
          {/* Cart Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-4">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center mr-3">
                  <span className="text-white">🛒</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Shopping Cart</h3>
              </div>

              {cart.length === 0 ? (
                <p className="text-gray-500 text-sm">Your cart is empty</p>
              ) : (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div key={item.cartId} className="flex justify-between items-center py-2 border-b border-gray-100">
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">${item.price}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.cartId)}
                        className="text-red-500 hover:text-red-700 text-sm"
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center font-semibold">
                      <span>Total:</span>
                      <span className="text-green-600">${cartTotal}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* API Configuration */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="text-sm font-medium text-gray-900 mb-3">API Configuration</h4>
                <div className="space-y-3">
                  <input
                    type="password"
                    placeholder="Coinbase API Key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <select
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {currencies.map((currency) => (
                      <option key={currency} value={currency}>{currency}</option>
                    ))}
                  </select>
                </div>
                {!apiKey && (
                  <p className="text-xs text-orange-600 mt-2">
                    ⚠️ Add API key to enable payments
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-2">
            <div className="grid md:grid-cols-2 gap-6">
              {products.map((product) => (
                <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                  <div className="p-6">
                    <div className="text-4xl mb-4">{product.image}</div>
                    <div className="mb-3">
                      <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full mb-2">
                        {product.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-4">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-green-600">${product.price}</span>
                      <button
                        onClick={() => addToCart(product)}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Checkout Section */}
        {cart.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mr-4">
                <span className="text-white text-lg">💳</span>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                <p className="text-gray-600">Complete your purchase securely</p>
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              <div className="space-y-3">
                {cart.map((item, index) => (
                  <div key={item.cartId} className="flex justify-between items-center py-2">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">{item.image}</span>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">{item.category}</p>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-900">${item.price}</span>
                  </div>
                ))}
                <div className="border-t border-gray-300 pt-3 mt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-green-600">${cartTotal}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Payment Options */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Coinbase Commerce Payment */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">💳</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Coinbase Commerce</h4>
                    <p className="text-sm text-gray-600">Credit cards, PayPal, digital wallets</p>
                  </div>
                </div>

                {apiKey ? (
                  <PaymentButton
                    coinbaseApiKey={apiKey}
                    paymentOptions={{
                      amount: cartTotal,
                      currency: selectedCurrency,
                      description: `Order: ${cart.length} items`,
                      metadata: {
                        orderId: `order_${Date.now()}`,
                        items: cart.map(item => ({ id: item.id, name: item.name, price: item.price }))
                      },
                      redirectUrl: `${baseUrl}/success`,
                      cancelUrl: `${baseUrl}/cancel`,
                    }}
                    onSuccess={(result) => {
                      alert(`Payment successful! Order ID: ${result.chargeId}`);
                      setCart([]); // Clear cart on success
                    }}
                    onError={(error) => {
                      alert(`Payment error: ${error}`);
                    }}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                  >
                    Pay ${cartTotal} with Coinbase
                  </PaymentButton>
                ) : (
                  <div className="text-center py-4">
                    <p className="text-gray-500 text-sm mb-3">API key required</p>
                    <button
                      onClick={() => document.querySelector('input[type="password"]')?.scrollIntoView()}
                      className="text-blue-600 hover:text-blue-800 text-sm underline"
                    >
                      Configure API key →
                    </button>
                  </div>
                )}
              </div>

              {/* Native Crypto Payment */}
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <span className="text-2xl mr-3">🔗</span>
                  <div>
                    <h4 className="font-semibold text-gray-900">Native Crypto</h4>
                    <p className="text-sm text-gray-600">Direct blockchain payments</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-center py-4">
                    <p className="text-gray-500 text-sm mb-3">Connect your wallet</p>
                    <div className="text-xs text-gray-400">
                      {network === 'mainnet' ? '🌐 Mainnet' : '🧪 Testnet'} payments
                    </div>
                  </div>

                  {/* Placeholder for wallet payment buttons */}
                  <div className="space-y-2">
                    <button
                      className="w-full bg-gray-100 text-gray-500 py-2 px-4 rounded text-sm cursor-not-allowed"
                      disabled
                    >
                      Pay with ETH/MATIC/BNB
                    </button>
                    <button
                      className="w-full bg-gray-100 text-gray-500 py-2 px-4 rounded text-sm cursor-not-allowed"
                      disabled
                    >
                      Pay with SOL
                    </button>
                  </div>

                  <p className="text-xs text-orange-600 text-center">
                    Wallet integration coming in v1.0.1
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Wallet Connection Section */}
        <WalletSection />

        {/* Features Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl">💳</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Coinbase Commerce</h3>
            <p className="text-gray-600 text-sm mb-4">
              Professional payment processing with hosted checkout, multi-currency support, and webhooks.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✅ Credit cards & PayPal</li>
              <li>✅ Hosted checkout pages</li>
              <li>✅ Webhook notifications</li>
              <li>✅ Subscription billing</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl">🔗</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Native Crypto</h3>
            <p className="text-gray-600 text-sm mb-4">
              Direct blockchain payments with wallet integration and multi-chain support.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✅ 7+ wallet support</li>
              <li>✅ 5+ blockchain networks</li>
              <li>✅ Instant settlements</li>
              <li>✅ True ownership</li>
            </ul>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-xl">🔒</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">402 Protocol</h3>
            <p className="text-gray-600 text-sm mb-4">
              Future-proof payment protocol for unified payment handling across all methods.
            </p>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>✅ Unified API</li>
              <li>✅ Method switching</li>
              <li>✅ Future payments ready</li>
              <li>✅ Protocol compliant</li>
            </ul>
          </div>
        </div>

        {/* Code Examples Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mr-4">
              <span className="text-white text-lg">📚</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Code Examples</h2>
              <p className="text-gray-600">Complete implementation examples for all library features</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Coinbase Payment Button */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-blue-600">💳</span>
                </span>
                Coinbase Payment Button
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-sm text-gray-800 overflow-x-auto"><code>{`import { PaymentButton } from 'react-next-402-coinbase-payments';

function App() {
  return (
    <PaymentButton
      coinbaseApiKey="your-api-key"
      paymentOptions={{
        amount: 25,
        currency: 'USD',
        description: 'Premium subscription'
      }}
      onSuccess={(result) => {
        console.log('Payment successful:', result);
      }}
    >
      Pay $25
    </PaymentButton>
  );
}`}</code></pre>
              </div>
            </div>

            {/* use402Payment Hook */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-green-600">🎣</span>
                </span>
                use402Payment Hook
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-sm text-gray-800 overflow-x-auto"><code>{`import { use402Payment } from 'react-next-402-coinbase-payments';

function PaymentForm() {
  const { initiatePayment, isLoading } = use402Payment({
    coinbaseApiKey: 'your-api-key',
    onPaymentSuccess: (result) => {
      // Handle success
    }
  });

  return (
    <button
      onClick={() => initiatePayment({
        amount: 10,
        currency: 'USD'
      })}
      disabled={isLoading}
    >
      {isLoading ? 'Processing...' : 'Pay $10'}
    </button>
  );
}`}</code></pre>
              </div>
            </div>

            {/* Wallet Connection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-purple-600">🔗</span>
                </span>
                Wallet Connection (v0.0.4)
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-sm text-gray-800 overflow-x-auto"><code>{`import { useWallet, WalletConnectButton } from 'react-next-402-coinbase-payments';

function WalletDemo() {
  const { connectedWallet } = useWallet();

  return (
    <div>
      <WalletConnectButton
        onConnect={(wallet) => {
          console.log('Connected:', wallet.address);
        }}
      />
      {connectedWallet && (
        <p>Connected to: {connectedWallet.address}</p>
      )}
    </div>
  );
}`}</code></pre>
              </div>
            </div>

            {/* Webhook Handler */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <span className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-orange-600">📡</span>
                </span>
                Webhook Handler
              </h3>
              <div className="bg-gray-50 rounded-lg p-4">
                <pre className="text-sm text-gray-800 overflow-x-auto"><code>{`import { processWebhook } from 'react-next-402-coinbase-payments';

// Next.js API Route
export default async function handler(req, res) {
  if (req.method === 'POST') {
    processWebhook(req.body, {
      onChargeConfirmed: (charge) => {
        // Update user subscription
        console.log('Payment confirmed:', charge.id);
      }
    });
    res.status(200).json({ received: true });
  }
}`}</code></pre>
              </div>
            </div>
          </div>

          {/* Installation & Setup */}
          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">Quick Start</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-blue-800 mb-2">Installation</h4>
                <pre className="bg-white p-3 rounded text-sm text-blue-900"><code>npm install react-next-402-coinbase-payments</code></pre>
              </div>
              <div>
                <h4 className="font-medium text-blue-800 mb-2">Get Coinbase API Key</h4>
                <p className="text-sm text-blue-700">
                  Visit <a href="https://commerce.coinbase.com" className="underline hover:text-blue-800">commerce.coinbase.com</a> to get your API key
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Webhooks Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mr-4">
              <span className="text-white">📡</span>
            </div>
            <h2 className="text-2xl font-semibold text-gray-900">Webhooks</h2>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-600 mb-2">
              Webhooks are processed at: <code className="bg-gray-200 px-2 py-1 rounded">/api/webhooks/coinbase</code>
            </p>
            <p className="text-gray-600">
              Configure webhook URL in Coinbase Commerce: <code className="bg-gray-200 px-2 py-1 rounded break-all">{baseUrl}/api/webhooks/coinbase</code>
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center text-gray-500 mt-12">
          <div className="flex justify-center mb-4">
            <img
              src="https://www.viainti.com/images/design-mode/logo-v.png"
              alt="Viainti Logo"
              className="h-8 w-auto opacity-50"
            />
          </div>
          <p className="text-sm">
            Demo of <strong className="text-coinbase-blue">react-next-402-coinbase-payments</strong> v1.0.0
          </p>
          <p className="text-sm mt-1">🔒 402 Protocol - 💳 Coinbase API + 🔗 Native Crypto Payments</p>
          <div className="flex justify-center space-x-2 mt-2">
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">Available Now</span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Coming Soon</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

function PaymentExample({ apiKey, selectedCurrency, baseUrl }: { apiKey: string; selectedCurrency: string; baseUrl: string }) {
  const { initiatePayment, isLoading, paymentResult } = use402Payment({
    coinbaseApiKey: apiKey,
    onPaymentSuccess: (result) => {
      console.log('Payment completed with hook:', result);
    },
    onPaymentError: (error) => {
      console.error('Error:', error);
    },
  });

  const [customAmount, setCustomAmount] = useState(5);

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Custom Amount ({selectedCurrency}):
        </label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={customAmount}
          onChange={(e) => setCustomAmount(Number(e.target.value))}
          className="input-field max-w-xs"
        />
      </div>

      <button
        onClick={() => initiatePayment({
          amount: customAmount,
          currency: selectedCurrency,
          description: `Custom payment - ${customAmount} ${selectedCurrency}`,
          redirectUrl: `${baseUrl}/success`,
          cancelUrl: `${baseUrl}/cancel`,
        })}
        disabled={isLoading || !apiKey}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed w-full md:w-auto"
      >
        {isLoading ? 'Processing...' : `Pay ${customAmount} ${selectedCurrency} with Hook`}
      </button>

      {paymentResult && (
        <div className={`mt-4 p-4 rounded-lg ${
          paymentResult.success
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}>
          <div className="flex items-center">
            <span className="mr-2">
              {paymentResult.success ? '✅' : '❌'}
            </span>
            <strong>{paymentResult.success ? 'Success' : 'Error'}</strong>
          </div>
          {paymentResult.chargeId && (
            <div className="mt-2 text-sm">
              Charge ID: <code className="bg-gray-100 px-2 py-1 rounded">{paymentResult.chargeId}</code>
            </div>
          )}
          {paymentResult.error && (
            <div className="mt-2 text-sm">
              Error: {paymentResult.error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function TestPaymentExample({ apiKey, selectedCurrency, baseUrl }: { apiKey: string; selectedCurrency: string; baseUrl: string }) {
  const { simulatePayment, getAvailableScenarios, resetTest, isLoading, paymentResult, currentScenario, isTestMode } = useTestPayment({
    coinbaseApiKey: apiKey,
    onPaymentSuccess: (result) => {
      console.log('Test payment completed:', result);
    },
    onPaymentError: (error) => {
      console.error('Test payment error:', error);
    },
    testMode: {
      enabled: true,
      scenarios: [
        { id: 'success', name: 'Pago Exitoso', result: 'success', delay: 2000 },
        { id: 'error', name: 'Error de Pago', result: 'error', delay: 1500, errorMessage: 'Test: Insufficient funds' },
        { id: 'pending', name: 'Pago Pendiente', result: 'pending', delay: 3000 }
      ],
      onTestComplete: (result) => {
        console.log('Test scenario completed:', result.scenario.name);
      }
    }
  });

  const scenarios = getAvailableScenarios();

  return (
    <div className="bg-gray-50 p-6 rounded-lg">
      <div className="mb-4">
        <div className="flex items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Test Mode:</span>
          <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
            isTestMode ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
          }`}>
            {isTestMode ? 'ENABLED' : 'DISABLED'}
          </span>
        </div>
        <p className="text-sm text-gray-600">Simulate different payment scenarios without real transactions.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-3 mb-4">
        {scenarios.map((scenario) => (
          <button
            key={scenario.id}
            onClick={() => simulatePayment(scenario.id)}
            disabled={isLoading || !apiKey}
            className={`p-3 rounded-lg text-sm font-medium transition-all duration-200 ${
              scenario.result === 'success'
                ? 'bg-green-100 hover:bg-green-200 text-green-800 border border-green-300'
                : scenario.result === 'error'
                ? 'bg-red-100 hover:bg-red-200 text-red-800 border border-red-300'
                : 'bg-yellow-100 hover:bg-yellow-200 text-yellow-800 border border-yellow-300'
            } disabled:opacity-50 disabled:cursor-not-allowed`}
          >
            {scenario.name}
          </button>
        ))}
      </div>

      <button
        onClick={resetTest}
        className="btn-secondary text-sm"
      >
        Reset Test
      </button>

      {currentScenario && (
        <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>Running:</strong> {currentScenario.name}
            {isLoading && <span className="ml-2 animate-pulse">⏳</span>}
          </p>
        </div>
      )}

      {paymentResult && (
        <div className={`mt-4 p-4 rounded-lg ${
          paymentResult.success
            ? 'bg-green-50 border border-green-200 text-green-800'
            : 'bg-red-50 border border-red-200 text-red-800'
        }`}>
          <div className="flex items-center">
            <span className="mr-2">
              {paymentResult.success ? '✅' : '❌'}
            </span>
            <strong>Test {paymentResult.success ? 'Success' : 'Error'}</strong>
          </div>
          {paymentResult.chargeId && (
            <div className="mt-2 text-sm">
              Test Charge ID: <code className="bg-gray-100 px-2 py-1 rounded">{paymentResult.chargeId}</code>
            </div>
          )}
          {paymentResult.error && (
            <div className="mt-2 text-sm">
              Error: {paymentResult.error}
            </div>
          )}
        </div>
      )}
    </div>
  );
}