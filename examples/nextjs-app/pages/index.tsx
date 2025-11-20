import { PaymentButton, use402Payment } from 'react-next-402-coinbase-payments';

export default function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Ejemplo de Pagos 402 con Coinbase</h1>
      <p>Configura tu API key de Coinbase Commerce en las variables de entorno.</p>

      <div style={{ margin: '2rem 0' }}>
        <h2>Usando PaymentButton</h2>
        <PaymentButton
          coinbaseApiKey="tu-api-key-aqui"
          paymentOptions={{
            amount: 10,
            currency: 'USD',
            description: 'Acceso a contenido premium',
          }}
          onSuccess={(result) => {
            alert('¡Pago exitoso! ID: ' + result.chargeId);
          }}
          onError={(error) => {
            alert('Error en pago: ' + error);
          }}
        >
          Pagar $10 por Acceso Premium
        </PaymentButton>
      </div>

      <div style={{ margin: '2rem 0' }}>
        <h2>Usando el Hook</h2>
        <PaymentExample />
      </div>
    </div>
  );
}

function PaymentExample() {
  const { initiatePayment, isLoading } = use402Payment({
    coinbaseApiKey: 'tu-api-key-aqui',
    onPaymentSuccess: (result) => {
      alert('Pago completado con hook!');
    },
    onPaymentError: (error) => {
      alert('Error: ' + error);
    },
  });

  return (
    <button
      onClick={() => initiatePayment({
        amount: 5,
        currency: 'USD',
        description: 'Compra con hook',
      })}
      disabled={isLoading}
      style={{
        background: '#28a745',
        color: 'white',
        border: 'none',
        padding: '10px 20px',
        borderRadius: '4px',
        cursor: isLoading ? 'not-allowed' : 'pointer',
      }}
    >
      {isLoading ? 'Procesando...' : 'Pagar $5 con Hook'}
    </button>
  );
}