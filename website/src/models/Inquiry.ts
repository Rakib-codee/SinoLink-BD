import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInquiry extends Document {
  name: string;
  phone: string;
  email?: string;
  customerType: "B2B" | "B2C";
  productName: string;
  productDescription?: string;
  productImage?: string;
  productLink?: string;
  quantity: number;
  budget?: number;
  currency: "BDT" | "USD" | "RMB";
  deadline?: string;
  shippingPreference: "air" | "sea";
  notes?: string;
  status: "new" | "contacted" | "quoted" | "converted" | "closed";
  createdAt: Date;
  updatedAt: Date;
}

const InquirySchema = new Schema<IInquiry>(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    customerType: {
      type: String,
      enum: ["B2B", "B2C"],
      required: true,
    },
    productName: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    productDescription: String,
    productImage: String,
    productLink: String,
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: 1,
    },
    budget: Number,
    currency: {
      type: String,
      enum: ["BDT", "USD", "RMB"],
      default: "BDT",
    },
    deadline: String,
    shippingPreference: {
      type: String,
      enum: ["air", "sea"],
      default: "sea",
    },
    notes: String,
    status: {
      type: String,
      enum: ["new", "contacted", "quoted", "converted", "closed"],
      default: "new",
    },
  },
  { timestamps: true }
);

const Inquiry: Model<IInquiry> =
  mongoose.models.Inquiry || mongoose.model<IInquiry>("Inquiry", InquirySchema);

export default Inquiry;
