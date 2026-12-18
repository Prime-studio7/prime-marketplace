import { NextRequest, NextResponse } from "next/server";
import { getSession, requireAuth } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const session = await requireAuth();
    const orders = await prisma.order.findMany({
      where: { userId: session.id },
      include: { orderItems: { include: { product: true } } },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(orders);
  } catch {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await requireAuth();
    const body = await req.json();
    const { items, subtotal, tax, discount, total, paymentIntentId } = body;

    const orderNumber = "FENIX-" + Math.floor(1000 + Math.random() * 9000);

    const order = await prisma.order.create({
      data: {
        orderNumber,
        userId: session.id,
        status: "CONFIRMED",
        paymentStatus: "PAID",
        subtotal: parseFloat(subtotal),
        tax: parseFloat(tax),
        discount: parseFloat(discount || "0"),
        total: parseFloat(total),
        paymentIntentId,
        orderItems: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
            total: item.total,
          })),
        },
      },
      include: { orderItems: { include: { product: true } } },
    });

    // Create purchases for each item
    for (const item of items) {
      await prisma.purchase.create({
        data: {
          userId: session.id,
          productId: item.productId,
          orderId: order.id,
          downloadUrl: item.product?.downloadUrl || null,
        },
      });
    }

    // Clear cart
    await prisma.cartItem.deleteMany({ where: { userId: session.id } });

    return NextResponse.json(order);
  } catch {
    return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
  }
}
