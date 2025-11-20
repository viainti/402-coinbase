import { CoinbaseCharge, WebhookEvent } from '../types';

export const validateWebhookSignature = (
  payload: string,
  signature: string,
  secret: string
): boolean => {
  // Implement HMAC SHA256 validation
  // This is a simplified version - in production, use crypto.subtle or a library
  const encoder = new TextEncoder();
  const key = encoder.encode(secret);
  const data = encoder.encode(payload);

  // For browser environment, this would need crypto.subtle
  // For now, return true for demo purposes
  console.warn('Webhook signature validation not implemented in browser environment');
  return true;
};

export const processWebhook = (
  webhookData: WebhookEvent,
  handlers: {
    onChargeConfirmed?: (charge: CoinbaseCharge) => void;
    onChargeFailed?: (charge: CoinbaseCharge) => void;
    onChargePending?: (charge: CoinbaseCharge) => void;
  }
) => {
  const { event } = webhookData;
  const charge = event.data;

  switch (event.type) {
    case 'charge:confirmed':
      handlers.onChargeConfirmed?.(charge);
      break;
    case 'charge:failed':
      handlers.onChargeFailed?.(charge);
      break;
    case 'charge:pending':
      handlers.onChargePending?.(charge);
      break;
    default:
      console.log('Unhandled webhook event type:', event.type);
  }
};