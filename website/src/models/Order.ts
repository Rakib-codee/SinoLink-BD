import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrderTimeline {
  status: string;
  date: Date;
  note?: string;
}

export interface IOrder extends Document {
  orderId: string;
  userId: mongoose.Types.ObjectId;
  inquiryId?: mongoose.Types.ObjectId;
  productName: string;
  productDescription?: string;
  quantity: number;
  unitPrice: number;
  totalProductCost: number;
  sourcingFee: number;
  shippingCost: number;
  totalCost: number;
  currency: "BDT" | "USD" | "RMB";
  status:
    | "placed"
    | "sourcing"
    | "production"
    | "qc"
    | "shipped"
    | "customs"
    | "delivered";
  shippingMethod: "air" | "sea";
  trackingNumber?: string;
  photos: string[];
  documents: string[];
  timeline: IOrderTimeline[];
  estimatedDelivery?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const OrderTimelineSchema = new Schema<IOrderTimeline>(
  {
    status: { type: String, required: true },
    date: { type: Date, default: Date.now },
    note: String,
  },
  { _id: false }
);

const OrderSchema = new Schema<IOrder>(
  {
    orderId: {
      type: String,
      required: true,
      unique: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    inquiryId: {
      type: Schema.Types.ObjectId,
      ref: "Inquiry",
    },
    productName: {
      type: String,
      required: true,
      trim: true,
    },
    productDescription: String,
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    unitPrice: {
      type: Number,
      required: true,
    },
    totalProductCost: {
      type: Number,
      required: true,
    },
    sourcingFee: {
      type: Number,
      default: 0,
    },
    shippingCost: {
      type: Number,
      default: 0,
    },
    totalCost: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      enum: ["BDT", "USD", "RMB"],
      default: "BDT",
    },
    status: {
      type: String,
      enum: ["placed", "sourcing", "production", "qc", "shipped", "customs", "delivered"],
      default: "placed",
    },
    shippingMethod: {
      type: String,
      enum: ["air", "sea"],
      default: "sea",
    },
    trackingNumber: String,
    photos: [String],
    documents: [String],
    timeline: [OrderTimelineSchema],
    estimatedDelivery: Date,
  },
  { timestamps: true }
);

// Auto-generate orderId before save
OrderSchema.pre("save", async function () {
  if (this.isNew && !this.orderId) {
    const year = new Date().getFullYear();
    const count = await mongoose.model("Order").countDocuments();
    this.orderId = `SL-${year}-${String(count + 1).padStart(4, "0")}`;
  }
});

const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);

export default Order;
