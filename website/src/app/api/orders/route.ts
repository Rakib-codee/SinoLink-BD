import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { authenticateRequest } from "@/lib/auth";
import Order from "@/models/Order";

// GET - List orders for current user or all (admin)
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const user = authenticateRequest(req);
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const status = searchParams.get("status");

    const filter: Record<string, string> = {};

    // If not admin, only show user's orders
    if (user.role !== "admin") {
      filter.userId = user.userId;
    }

    if (status) filter.status = status;

    const orders = await Order.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Order.countDocuments(filter);

    return NextResponse.json({
      orders,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: unknown) {
    console.error("Orders list error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST - Create order (admin only)
export async function POST(req: NextRequest) {
  try {
    await connectDB();

    const user = authenticateRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();

    const order = await Order.create({
      ...body,
      timeline: [
        {
          status: "placed",
          date: new Date(),
          note: "Order created",
        },
      ],
    });

    return NextResponse.json(
      { message: "Order created", order },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Order create error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
