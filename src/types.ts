export interface PaymentOptions {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, any>;
  redirectUrl?: string;
  cancelUrl?: string;
}

export interface PaymentResult {
  success: boolean;
  chargeId?: string;
  error?: string;
  redirectUrl?: string;
}

export interface CoinbaseCharge {
  id: string;
  code: string;
  amount: {
    amount: string;
    currency: string;
  };
  description?: string;
  hosted_url: string;
  status: string;
  metadata?: Record<string, any>;
}

export interface WebhookEvent {
  id: string;
  scheduled_for: string;
  event: {
    id: string;
    resource: string;
    type: string;
    api_version: string;
    created_at: string;
    data: CoinbaseCharge;
  };
}