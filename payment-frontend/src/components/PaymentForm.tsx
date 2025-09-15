import React, { useState } from 'react';
import type { FormEvent } from 'react';
import { CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';
import { Button, TextField, Typography, Container, Paper } from '@mui/material';

const PaymentForm: React.FC = () => {
  const stripe = useStripe();
  const elements = useElements();
  const [amount, setAmount] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string>('');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!stripe || !elements) {
      setMessage('Stripe not initialized');
      setLoading(false);
      return;
    }

    try {
      // Create payment on backend
      const { data } = await axios.post('http://localhost:3000/payments', { amount });
      const { stripeId } = data;

      // Create payment method with Stripe
      const { error } = await stripe.createPaymentMethod({
        type: 'card',
        card: elements.getElement(CardElement)!,
      });

      if (error) {
        setMessage(error.message || 'Payment failed');
      } else {
        // Simulate confirmation (in production, use webhooks)
        await axios.post('http://localhost:3000/payments/confirm', { stripeId });
        setMessage('Payment successful!');
      }
    } catch (err: any) {
      setMessage(`Payment failed: ${err.response?.data?.message || err.message}`);
    }
    setLoading(false);
  };

  return (
    <Container maxWidth="sm" className="mt-10">
      <Paper elevation={3} className="p-6">
        <Typography variant="h5" className="mb-4">
          Make a Payment
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            label="Amount ($)"
            type="number"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            fullWidth
            className="mb-4"
            inputProps={{ min: 1 }}
          />
          <div className="border border-gray-300 p-4 rounded mb-4">
            <CardElement options={{ style: { base: { fontSize: '16px' } } }} />
          </div>
          <Button
            variant="contained"
            color="primary"
            type="submit"
            disabled={!stripe || loading}
            fullWidth
            className="bg-blue-500 hover:bg-blue-700"
          >
            {loading ? 'Processing...' : 'Pay'}
          </Button>
        </form>
        {message && (
          <Typography className={`mt-4 ${message.includes('successful') ? 'text-green-500' : 'text-red-500'}`}>
            {message}
          </Typography>
        )}
      </Paper>
    </Container>
  );
};

export default PaymentForm;