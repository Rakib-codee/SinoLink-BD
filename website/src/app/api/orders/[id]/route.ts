import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { authenticateRequest } from "@/lib/auth";
import Order from "@/models/Order";

// GET - Get single order
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = authenticateRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const order = await Order.findOne({ orderId: id });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // Non-admin can only see their own orders
    if (user.role !== "admin" && order.userId.toString() !== user.userId) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    return NextResponse.json({ order });
  } catch (error: unknown) {
    console.error("Order get error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// PUT - Update order (admin only)
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const user = authenticateRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();

    const order = await Order.findOne({ orderId: id });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    // If status is changing, add to timeline
    if (body.status && body.status !== order.status) {
      order.timeline.push({
        status: body.status,
        date: new Date(),
        note: body.statusNote || `Status updated to ${body.status}`,
      });
      order.status = body.status;
    }

    // Update other fields
    if (body.trackingNumber) order.trackingNumber = body.trackingNumber;
    if (body.photos) order.photos = [...order.photos, ...body.photos];
    if (body.documents) order.documents = [...order.documents, ...body.documents];
    if (body.estimatedDelivery) order.estimatedDelivery = body.estimatedDelivery;

    await order.save();

    return NextResponse.json({ message: "Order updated", order });
  } catch (error: unknown) {
    console.error("Order update error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
