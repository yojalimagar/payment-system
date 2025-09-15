import { Controller, Post, Body } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post()
  async create(@Body() body: { amount: number }) {
    return this.paymentsService.createPayment(body.amount);
  }

  @Post('confirm')
  async confirm(@Body() body: { stripeId: string }) {
    return this.paymentsService.confirmPayment(body.stripeId);
  }
}