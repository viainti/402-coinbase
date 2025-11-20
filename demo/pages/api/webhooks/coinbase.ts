import { NextApiRequest, NextApiResponse } from 'next';

interface WebhookEvent {
  id: string;
  scheduled_for: string;
  event: {
    id: string;
    resource: string;
    type: string;
    api_version: string;
    created_at: string;
    data: any;
  };
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const signature = req.headers['x-cc-webhook-signature'] as string;
    const payload = JSON.stringify(req.body);

    // Validar firma del webhook (simplificada para demo)
    const webhookSecret = process.env.COINBASE_WEBHOOK_SECRET;
    if (webhookSecret) {
      // Implementación simplificada de validación HMAC
      console.log('Webhook signature validation would happen here');
    }

    // Procesar el webhook
    const webhookData: WebhookEvent = req.body;
    const { event } = webhookData;
    const charge = event.data;

    switch (event.type) {
      case 'charge:confirmed':
        console.log('💰 Pago confirmado:', {
          id: charge.id,
          amount: charge.amount?.amount || 'N/A',
          currency: charge.amount?.currency || 'N/A',
          description: charge.description,
        });
        // Aquí actualizarías tu base de datos
        break;

      case 'charge:failed':
        console.log('❌ Pago fallido:', charge.id);
        break;

      case 'charge:pending':
        console.log('⏳ Pago pendiente:', charge.id);
        break;

      default:
        console.log('📨 Webhook recibido:', event.type);
    }

    res.status(200).json({ received: true });
  } catch (error) {
    console.error('Error procesando webhook:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}