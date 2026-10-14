import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const GET = async () => {
  const books = await prisma.book.findMany({
    where: {
      discounts: {
        none: {},
      },
    },
  });
  return NextResponse.json({ books }, { status: 200 });
};

const POST = async (request: Request) => {
  const { bookIds, discountPercentage } = await request.json();
  if (!bookIds || !discountPercentage) {
    return NextResponse.json(
      { message: "Missing bookIds or discountPercentage" },
      { status: 400 },
    );
  }
  const discountPercentageNumber = Number(discountPercentage);
  if (discountPercentageNumber < 1 || discountPercentageNumber > 100) {
    return NextResponse.json(
      { message: "Discount percentage must be between 1 and 100" },
      { status: 400 },
    );
  }
  if (!Array.isArray(bookIds) || bookIds.length === 0) {
    return NextResponse.json(
      { message: "bookIds must be a non-empty array" },
      { status: 400 },
    );
  }

  const discount = await prisma.discount.createMany({
    data: bookIds.map((bookId: string) => ({
      bookId,
      discountPercentage: discountPercentageNumber,
    })),
  });
  return NextResponse.json({ discount }, { status: 201 });
};

export { GET, POST };
