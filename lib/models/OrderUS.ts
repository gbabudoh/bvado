import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IOrderItem {
  product_id: mongoose.Types.ObjectId;
  name_snapshot: string;
  price_paid: number;
  quantity: number;
  supplier_sku: string;
}

export interface IFulfillment {
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  dropshipping_partner?: 'spocket' | 'printful' | 'custom';
  supplier_order_id?: string;
  tracking_number?: string;
  shipped_date?: Date;
}

export interface IOrderUS extends Document {
  user_id: mongoose.Types.ObjectId;
  stripe_charge_id: string;
  order_date: Date;
  total_amount: mongoose.Types.Decimal128;
  shipping_address: {
    full_name: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    postal_code: string;
    country: string;
    phone?: string;
  };
  items: IOrderItem[];
  fulfillment: IFulfillment;
  currency: 'USD' | 'CAD';
}

const OrderItemSchema = new Schema<IOrderItem>(
  {
    product_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'Product',
    },
    name_snapshot: {
      type: String,
      required: true,
    },
    price_paid: {
      type: Number,
      required: true,
      min: 0,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    supplier_sku: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const FulfillmentSchema = new Schema<IFulfillment>(
  {
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    dropshipping_partner: {
      type: String,
      enum: ['spocket', 'printful', 'custom'],
    },
    supplier_order_id: String,
    tracking_number: String,
    shipped_date: Date,
  },
  { _id: false }
);

const OrderUSSchema = new Schema<IOrderUS>(
  {
    user_id: {
      type: Schema.Types.ObjectId,
      required: true,
      ref: 'User',
      index: true,
    },
    stripe_charge_id: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    order_date: {
      type: Date,
      default: Date.now,
      index: true,
    },
    total_amount: {
      type: Schema.Types.Decimal128,
      required: true,
    },
    shipping_address: {
      full_name: { type: String, required: true },
      address_line1: { type: String, required: true },
      address_line2: String,
      city: { type: String, required: true },
      state: { type: String, required: true },
      postal_code: { type: String, required: true },
      country: { type: String, required: true },
      phone: String,
    },
    items: {
      type: [OrderItemSchema],
      required: true,
    },
    fulfillment: {
      type: FulfillmentSchema,
      default: () => ({}),
    },
    currency: {
      type: String,
      enum: ['USD', 'CAD'],
      default: 'USD',
    },
  },
  {
    timestamps: true,
  }
);

const OrderUS: Model<IOrderUS> = mongoose.models.OrderUS || mongoose.model<IOrderUS>('OrderUS', OrderUSSchema);

export default OrderUS;

