import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import axios from 'axios';
import * as jwt from 'jsonwebtoken';
import { Order, OrderDocument } from '../schemas/order.schema';
import { OrderStatus, OrderStatusDocument } from '../schemas/order-status.schema';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    @InjectModel(OrderStatus.name) private orderStatusModel: Model<OrderStatusDocument>,
  ) {}

  async createPayment(amount: string, callback_url?: string, student?: any) {
    const customOrderId = `ORD-${Date.now()}`;

    // 1) create Order
    const order = await this.orderModel.create({
      school_id: process.env.SCHOOL_ID,
      student_info: student || {},
      custom_order_id: customOrderId,
    });

    // 2) create signed JWT for external API
    const sign = jwt.sign(
      {
        school_id: process.env.SCHOOL_ID,
        amount,
        callback_url: callback_url || process.env.CALLBACK_URL,
      },
      process.env.PG_KEY!,
    );

    // 3) call Edviron API
    const resp = await axios.post(
      process.env.PAYMENT_API_URL!,
      {
        school_id: process.env.SCHOOL_ID,
        amount,
        callback_url: callback_url || process.env.CALLBACK_URL,
        sign,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.PAYMENT_API_KEY}`,
          'Content-Type': 'application/json',
        },
      },
    );

    const { collect_request_id, Collect_request_url } = resp.data;

    // 4) save OrderStatus
    await this.orderStatusModel.create({
      collect_request_id,
      order_ref: order._id,
      order_amount: Number(amount),
      status: 'CREATED',
    });

    return { custom_order_id: customOrderId, collect_request_id, payment_url: Collect_request_url };
  }
}
