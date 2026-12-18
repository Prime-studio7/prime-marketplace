import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const search = searchParams.get("search");
    const sort = searchParams.get("sort") || "featured";
    const featured = searchParams.get("featured");
    const topSeller = searchParams.get("topSeller");

    const where: any = {
      isActive: true,
    };

    if (category && category !== "all") {
      where.categoryId = category;
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { shortDescription: { contains: search, mode: "insensitive" } },
      ];
    }

    if (featured === "true") where.isFeatured = true;
    if (topSeller === "true") where.isTopSeller = true;

    const orderBy: any = {};
    if (sort === "price-low") orderBy.price = "asc";
    if (sort === "price-high") orderBy.price = "desc";
    if (sort === "newest") orderBy.createdAt = "desc";
    if (sort === "popular") orderBy.reviewCount = "desc";

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: { category: true },
    });

    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const product = await prisma.product.create({
      data: body,
      include: { category: true },
    });
    return NextResponse.json(product);
  } catch (error) {
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
