import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type OrderStatusDocument = OrderStatus & Document;

@Schema({ timestamps: true })
export class OrderStatus {
  @Prop({ required: true }) // gateway's collect_request_id
  collect_request_id: string;

  @Prop({ type: Types.ObjectId, ref: 'Order' })
  order_ref?: Types.ObjectId;

  @Prop({ type: Number })
  order_amount?: number;

  @Prop({ type: Number })
  transaction_amount?: number;

  @Prop()
  payment_mode?: string;

  @Prop()
  payment_details?: string;

  @Prop()
  bank_reference?: string;

  @Prop()
  payment_message?: string;

  @Prop()
  status?: string;

  @Prop()
  error_message?: string;

  @Prop({ type: Date })
  payment_time?: Date;
}

export const OrderStatusSchema = SchemaFactory.createForClass(OrderStatus);

// Indexes
OrderStatusSchema.index({ collect_request_id: 1 });
OrderStatusSchema.index({ order_ref: 1 });
OrderStatusSchema.index({ status: 1, payment_time: -1 });
