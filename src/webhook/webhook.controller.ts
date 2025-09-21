import { Controller, Post, Body, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { WebhookLog, WebhookLogDocument } from '../schemas/webhook-log.schema';
import { OrderStatus, OrderStatusDocument } from '../schemas/order-status.schema';

@Controller()
export class WebhookController {
  private logger = new Logger('Webhook');

  constructor(
    @InjectModel(WebhookLog.name) private webhookLogModel: Model<WebhookLogDocument>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
  ) {}

  @Post('webhook')
  async receive(@Body() body: any) {
    // Save raw webhook payload
    await this.webhookLogModel.create({ payload: body, receivedAt: new Date() });

    const orderInfo = body.order_info || body;
    const collectId = orderInfo.order_id;

    let statusDoc = await this.orderStatusModel.findOne({ collect_request_id: collectId });

    if (!statusDoc) {
      statusDoc = await this.orderStatusModel.create({ collect_request_id: collectId });
    }

    // Update fields
    statusDoc.order_amount = orderInfo.order_amount;
    statusDoc.transaction_amount = orderInfo.transaction_amount;
    statusDoc.payment_mode = orderInfo.payment_mode;
    statusDoc.payment_details = orderInfo.payemnt_details || orderInfo.payment_details;
    statusDoc.bank_reference = orderInfo.bank_reference;
    statusDoc.payment_message = orderInfo.Payment_message || orderInfo.payment_message;
    statusDoc.status = orderInfo.status;
    statusDoc.error_message = orderInfo.error_message;
    statusDoc.payment_time = orderInfo.payment_time ? new Date(orderInfo.payment_time) : new Date();

    await statusDoc.save();
    this.logger.log(`Webhook updated for collectId=${collectId}`);

    return { ok: true };
  }
}
