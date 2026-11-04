import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const categoryName = new URL(request.url).searchParams.get("name");

  if (!categoryName) {
    return NextResponse.json(
      { error: "Category name is required." },
      { status: 400 },
    );
  }

  const category = await prisma.nytBookList.findFirst({
    where: { list_name_encoded: categoryName },
    include: {
      nyt_books: {
        include: {
          book: true,
        },
      },
    },
  });

  if (!category) {
    return NextResponse.json({ error: "Category not found." }, { status: 404 });
  }

  return NextResponse.json(category.nyt_books.map(({ book }) => book));
}
