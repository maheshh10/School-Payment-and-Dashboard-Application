import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Post('create-payment')
  async create(@Body() body: { amount: string; callback_url?: string; student?: any }) {
    return this.paymentsService.createPayment(body.amount, body.callback_url, body.student);
  }
}
