import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, PipelineStage } from 'mongoose'; // <-- import PipelineStage
import { OrderStatus, OrderStatusDocument } from '../schemas/order-status.schema';
import { Order, OrderDocument } from '../schemas/order.schema';

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
  ) {}

  async getAllTransactions({ page = 1, limit = 10, sort = '-payment_time' }) {
    const skip = (page - 1) * limit;

    const pipeline: PipelineStage[] = [
      {
        $lookup: {
          from: 'orders',
          localField: 'order_ref',
          foreignField: '_id',
          as: 'order',
        },
      },
      { $unwind: { path: '$order', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          collect_id: '$collect_request_id',
          school_id: '$order.school_id',
          gateway: '$order.gateway_name',
          order_amount: 1,
          transaction_amount: 1,
          status: 1,
          custom_order_id: '$order.custom_order_id',
          payment_time: 1,
        },
      },
      { $sort: { payment_time: sort === '-payment_time' ? -1 : 1 } }, // <-- dynamic sort
      { $skip: skip },
      { $limit: limit },
    ];

    return this.orderStatusModel.aggregate(pipeline);
  }

  async getStatusByCustomOrderId(customOrderId: string) {
    const order = await this.orderModel.findOne({ custom_order_id: customOrderId });
    if (!order) throw new NotFoundException('Order not found');

    const status = await this.orderStatusModel.findOne({ order_ref: order._id });
    if (!status) throw new NotFoundException('Transaction status not found');

    return { order, status };
  }
}
