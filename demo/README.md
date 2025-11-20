# 🚀 Demo: React Next 402 Coinbase Payments

This is a functional demo of the `react-next-402-coinbase-payments` library that shows how to integrate 402 protocol payments with Coinbase in Next.js applications.

## ✨ Demo Features

- **Interactive interface** to test payments
- **PaymentButton component** with different configurations
- **use402Payment hook** with programmatic handling
- **Result pages** (success/cancellation)
- **API route for webhooks** from Coinbase
- **Complete setup** of Next.js with TypeScript

## 🛠️ Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your Coinbase Commerce credentials:
   ```env
   COINBASE_API_KEY=your-real-api-key
   COINBASE_WEBHOOK_SECRET=your-webhook-secret
   ```

3. **Get your API Key:**
   - Go to [commerce.coinbase.com](https://commerce.coinbase.com)
   - Create an account and get your API key
   - For webhooks, configure the URL: `http://localhost:3000/api/webhooks/coinbase`

## 🚀 Run the Demo

### From the demo directory:
```bash
npm run dev
```

### From the project root directory:
```bash
npm run demo
```

The demo runs on **port 4020** (related to the 402 protocol).

Open [http://localhost:4020](http://localhost:4020) in your browser.

> **Note:** The demo is optimized for development. Production build may have local module resolution issues, but development mode works perfectly.

## 📋 How to Test

1. **Enter your API Key** in the configuration field
2. **Test PaymentButton** with different amounts
3. **Test the Hook** with custom amounts
4. **Simulate payments** (in sandbox mode if available)
5. **Check webhooks** in the server console

## 📁 Demo Structure

```
demo/
├── pages/
│   ├── index.tsx          # Main page with examples
│   ├── success.tsx        # Successful payment page
│   ├── cancel.tsx         # Cancelled payment page
│   └── api/
│       └── webhooks/
│           └── coinbase.ts # Webhook handler
├── package.json
├── next.config.js
├── tsconfig.json
└── .env.example
```

## 🔧 API Routes

### Webhooks
- **URL:** `/api/webhooks/coinbase`
- **Method:** POST
- **Description:** Processes payment events from Coinbase Commerce

## 🎯 Next Steps

After testing the demo, you can:

1. **Publish the library** on npm
2. **Integrate it** into your own application
3. **Configure webhooks** in production
4. **Customize** the UI and payment logic

## 📚 Documentation

For more information about the library, check the main README in the project root.

---

**Note:** This demo uses the local library. To use the published version, change the dependency in `package.json` to `"react-next-402-coinbase-payments": "^1.0.0"`.