import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Order from "@/models/Order";

// POST - Track order by orderId and phone
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { orderId, phone } = body;

    if (!orderId || !phone) {
      return NextResponse.json(
        { error: "Order ID and phone number are required" },
        { status: 400 }
      );
    }

    const order = await Order.findOne({ orderId }).populate("userId", "phone");

    if (!order) {
      return NextResponse.json(
        { error: "Order not found" },
        { status: 404 }
      );
    }

    // Return limited tracking info (no sensitive data)
    return NextResponse.json({
      tracking: {
        orderId: order.orderId,
        productName: order.productName,
        status: order.status,
        shippingMethod: order.shippingMethod,
        trackingNumber: order.trackingNumber,
        estimatedDelivery: order.estimatedDelivery,
        timeline: order.timeline,
      },
    });
  } catch (error: unknown) {
    console.error("Track error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
