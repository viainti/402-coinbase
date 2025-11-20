import { useState, useCallback } from 'react';
import { PaymentOptions, PaymentResult } from '../types';

interface TestScenario {
  id: string;
  name: string;
  result: 'success' | 'error' | 'pending';
  delay?: number; // in milliseconds
  errorMessage?: string;
}

interface TestModeConfig {
  enabled: boolean;
  scenarios: TestScenario[];
  onTestComplete?: (result: PaymentResult & { scenario: TestScenario }) => void;
}

interface UseTestPaymentOptions {
  coinbaseApiKey: string;
  onPaymentSuccess?: (result: PaymentResult) => void;
  onPaymentError?: (error: string) => void;
  testMode?: TestModeConfig;
}

const defaultScenarios: TestScenario[] = [
  {
    id: 'success',
    name: 'Pago Exitoso',
    result: 'success',
    delay: 2000
  },
  {
    id: 'error',
    name: 'Error de Pago',
    result: 'error',
    delay: 1500,
    errorMessage: 'Payment failed: Insufficient funds'
  },
  {
    id: 'pending',
    name: 'Pago Pendiente',
    result: 'pending',
    delay: 3000
  }
];

export const useTestPayment = ({
  coinbaseApiKey,
  onPaymentSuccess,
  onPaymentError,
  testMode
}: UseTestPaymentOptions) => {
  const [isLoading, setIsLoading] = useState(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);
  const [currentScenario, setCurrentScenario] = useState<TestScenario | null>(null);

  const simulatePayment = useCallback(async (scenarioId: string) => {
    if (!testMode?.enabled) {
      throw new Error('Test mode is not enabled');
    }

    const scenario = testMode.scenarios.find(s => s.id === scenarioId) ||
                    defaultScenarios.find(s => s.id === scenarioId);

    if (!scenario) {
      throw new Error(`Test scenario '${scenarioId}' not found`);
    }

    setIsLoading(true);
    setCurrentScenario(scenario);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, scenario.delay || 2000));

    let result: PaymentResult;

    switch (scenario.result) {
      case 'success':
        result = {
          success: true,
          chargeId: `test_charge_${Date.now()}`,
          redirectUrl: 'https://example.com/success'
        };
        setPaymentResult(result);
        onPaymentSuccess?.(result);
        break;

      case 'error':
        result = {
          success: false,
          error: scenario.errorMessage || 'Test payment failed'
        };
        setPaymentResult(result);
        onPaymentError?.(scenario.errorMessage || 'Test payment failed');
        break;

      case 'pending':
        result = {
          success: true,
          chargeId: `test_charge_${Date.now()}`,
          redirectUrl: 'https://example.com/pending'
        };
        setPaymentResult(result);
        // For pending, we don't call success callback yet
        break;
    }

    // Call test completion callback
    testMode.onTestComplete?.({ ...result, scenario });

    setIsLoading(false);
  }, [testMode, onPaymentSuccess, onPaymentError]);

  const initiatePayment = useCallback(async (options: PaymentOptions) => {
    if (testMode?.enabled) {
      // In test mode, don't make real API calls
      console.warn('useTestPayment: Test mode enabled, use simulatePayment() instead');
      return;
    }

    // Fallback to real payment logic (would need to integrate with actual use402Payment)
    console.log('Real payment would be initiated here:', options);
  }, [testMode]);

  const getAvailableScenarios = useCallback(() => {
    return testMode?.scenarios || defaultScenarios;
  }, [testMode]);

  const resetTest = useCallback(() => {
    setIsLoading(false);
    setPaymentResult(null);
    setCurrentScenario(null);
  }, []);

  return {
    initiatePayment,
    simulatePayment,
    getAvailableScenarios,
    resetTest,
    isLoading,
    paymentResult,
    currentScenario,
    isTestMode: testMode?.enabled || false
  };
};