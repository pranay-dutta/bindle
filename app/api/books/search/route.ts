import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

const MAX_RESULTS = 8;
const MAX_QUERY_LENGTH = 100;

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q")?.trim() ?? "";

  if (query.length < 2) {
    return NextResponse.json({ books: [] });
  }

  try {
    const books = await prisma.book.findMany({
      where: {
        title: {
          contains: query.slice(0, MAX_QUERY_LENGTH),
          mode: "insensitive",
        },
      },
      select: {
        id: true,
        title: true,
        author: true,
        image: true,
      },
      orderBy: { title: "asc" },
      take: MAX_RESULTS,
    });

    return NextResponse.json({ books });
  } catch (error) {
    console.error("Failed to search books", error);
    return NextResponse.json(
      { error: "Unable to search books" },
      { status: 500 },
    );
  }
}
