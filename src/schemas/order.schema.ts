import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type OrderDocument = Order & Document;

@Schema()
export class StudentInfo {
  @Prop({ default: '' })
  name: string;

  @Prop({ default: '' })
  id: string;

  @Prop({ default: '' })
  email: string;
}

export const StudentInfoSchema = SchemaFactory.createForClass(StudentInfo);

@Schema({ timestamps: true })
export class Order {
  @Prop({ required: true })
  school_id: string;  // ❌ removed index:true here

  @Prop()
  trustee_id?: string;

  @Prop({ type: StudentInfoSchema, default: () => ({}) })
  student_info: StudentInfo;

  @Prop()
  gateway_name?: string;

  @Prop()
  custom_order_id?: string;  // ❌ removed index:true here

  @Prop()
  collect_request_id?: string;
}

export const OrderSchema = SchemaFactory.createForClass(Order);

// ✅ Keep indexes here
OrderSchema.index({ school_id: 1 });
OrderSchema.index({ custom_order_id: 1 });
