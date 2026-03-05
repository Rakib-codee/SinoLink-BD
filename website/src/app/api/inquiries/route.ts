import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { authenticateRequest, requireAdmin } from "@/lib/auth";
import Inquiry from "@/models/Inquiry";

// POST - Create new inquiry (public)
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();

    const {
      name,
      phone,
      email,
      customerType,
      productName,
      productDescription,
      productImage,
      productLink,
      quantity,
      budget,
      currency,
      deadline,
      shippingPreference,
      notes,
    } = body;

    // Validation
    if (!name || !phone || !customerType || !productName || !quantity) {
      return NextResponse.json(
        { error: "Name, phone, customer type, product name, and quantity are required" },
        { status: 400 }
      );
    }

    const inquiry = await Inquiry.create({
      name,
      phone,
      email,
      customerType,
      productName,
      productDescription,
      productImage,
      productLink,
      quantity,
      budget,
      currency,
      deadline,
      shippingPreference,
      notes,
    });

    return NextResponse.json(
      {
        message: "Inquiry submitted successfully",
        inquiry: {
          id: inquiry._id,
          productName: inquiry.productName,
          status: inquiry.status,
        },
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error("Inquiry create error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET - List inquiries (admin only)
export async function GET(req: NextRequest) {
  try {
    await connectDB();

    const user = authenticateRequest(req);
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const filter: Record<string, string> = {};
    if (status) filter.status = status;

    const inquiries = await Inquiry.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Inquiry.countDocuments(filter);

    return NextResponse.json({
      inquiries,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error: unknown) {
    console.error("Inquiries list error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
