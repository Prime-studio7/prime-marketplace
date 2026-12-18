import { NextRequest, NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const session = await getSession();
    // Cart is stored client-side via localStorage, but we can also sync with DB
    return NextResponse.json({ items: [] });
  } catch {
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    const body = await req.json();
    const { productId, quantity } = body;

    if (session) {
      await prisma.cartItem.upsert({
        where: {
          userId_productId: {
            userId: session.id,
            productId,
          },
        },
        update: { quantity },
        create: {
          userId: session.id,
          productId,
          quantity,
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update cart" }, { status: 500 });
  }
}
