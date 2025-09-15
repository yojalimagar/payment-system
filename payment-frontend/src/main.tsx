import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

// Replace with your Stripe publishable key (from Stripe dashboard, test mode)
const stripePromise = loadStripe('pk_test_51S4jUzK4kRCb4SzNAxNZhdgUmFH0SjPNxcVkrzq6pGwT2l9h8Ja5RfQOe7wZ8YV3WdKiIa1jz9DbRVastrZj7VVu00IyHGunms');

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Elements stripe={stripePromise}>
      <App />
    </Elements>
  </React.StrictMode>,
);