import { PaymentOptions, CoinbaseCharge } from '../types';

const COINBASE_COMMERCE_API_URL = 'https://api.commerce.coinbase.com/charges';

export class CoinbasePaymentService {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async createCharge(options: PaymentOptions): Promise<CoinbaseCharge> {
    const response = await fetch(COINBASE_COMMERCE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CC-Api-Key': this.apiKey,
        'X-CC-Version': '2018-03-22',
      },
      body: JSON.stringify({
        name: options.description || 'Pago 402',
        description: options.description,
        pricing_type: 'fixed_price',
        local_price: {
          amount: options.amount.toString(),
          currency: options.currency,
        },
        metadata: options.metadata,
        redirect_url: options.redirectUrl,
        cancel_url: options.cancelUrl,
      }),
    });

    if (!response.ok) {
      throw new Error(`Error creating charge: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data;
  }

  async getCharge(chargeId: string): Promise<CoinbaseCharge> {
    const response = await fetch(`${COINBASE_COMMERCE_API_URL}/${chargeId}`, {
      headers: {
        'X-CC-Api-Key': this.apiKey,
        'X-CC-Version': '2018-03-22',
      },
    });

    if (!response.ok) {
      throw new Error(`Error fetching charge: ${response.statusText}`);
    }

    const data = await response.json();
    return data.data;
  }
}

export const createCoinbaseService = (apiKey: string) => new CoinbasePaymentService(apiKey);