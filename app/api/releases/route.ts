import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { RECENT_RELEASE_WINDOW_DAYS, RELEASE_PAGE_SIZE } from "@/constants";

export async function GET(request: NextRequest) {
  const pageParam = request.nextUrl.searchParams.get("page") ?? "1";
  const page = Number(pageParam);

  if (!Number.isInteger(page) || page < 1 || page > 10000) {
    return NextResponse.json(
      { error: "Page must be a positive integer." },
      { status: 400 },
    );
  }

  const recentDate = new Date();
  recentDate.setDate(recentDate.getDate() - RECENT_RELEASE_WINDOW_DAYS);

  try {
    const books = await prisma.book.findMany({
      where: {
        OR: [
          { createdAt: { gte: recentDate } },
          { updatedAt: { gte: recentDate } },
        ],
      },
      orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }, { id: "asc" }],
      skip: (page - 1) * RELEASE_PAGE_SIZE,
      take: RELEASE_PAGE_SIZE + 1,
      select: {
        id: true,
        image: true,
        title: true,
        author: true,
        description: true,
        price: true,
        discount: true,
        isbn10: true,
        isbn13: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json({
      books: books.slice(0, RELEASE_PAGE_SIZE),
      hasMore: books.length > RELEASE_PAGE_SIZE,
    });
  } catch (error) {
    console.error("Failed to fetch release books:", error);
    return NextResponse.json(
      { error: "Unable to load more releases." },
      { status: 500 },
    );
  }
}
