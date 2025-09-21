import { Controller, Get, Query, UseGuards, Param } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { TransactionsService } from './transactions.service';

@Controller('transactions')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @UseGuards(AuthGuard('jwt'))
  @Get()
  async getAll(@Query('page') page: number, @Query('limit') limit: number) {
    return this.transactionsService.getAllTransactions({ page, limit });
  }

  // ✅ New endpoint
  @UseGuards(AuthGuard('jwt'))
  @Get('transaction-status/:custom_order_id')
  async getStatus(@Param('custom_order_id') custom_order_id: string) {
    return this.transactionsService.getStatusByCustomOrderId(custom_order_id);
  }
}
