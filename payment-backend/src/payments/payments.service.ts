import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private stripe: Stripe;

  constructor(
    @InjectRepository(Payment)
    private paymentRepo: Repository<Payment>,
  ) {
    // Validate STRIPE_SECRET_KEY
    if (!process.env.STRIPE_SECRET_KEY) {
      throw new Error('STRIPE_SECRET_KEY is not defined in environment variables');
    }

    // Initialize Stripe with the validated key
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2025-08-27.basil',
    });
  }

  async createPayment(amount: number): Promise<Payment> {
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: amount * 100, // in cents
      currency: 'usd',
    });

    const payment = this.paymentRepo.create({
      amount,
      status: 'pending',
      stripeId: paymentIntent.id,
    });
    return this.paymentRepo.save(payment);
  }

  async confirmPayment(stripeId: string): Promise<Payment> {
    const payment = await this.paymentRepo.findOne({ where: { stripeId } });
    if (!payment) throw new Error('Payment not found');

    // In production, use webhooks to confirm
    payment.status = 'success'; // Simulate
    return this.paymentRepo.save(payment);
  }
}