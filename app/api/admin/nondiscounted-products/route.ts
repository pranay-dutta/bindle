import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

const GET = async () => {
  const books = await prisma.book.findMany({
    // Get all books that do not have a discount
    where: {
      discount: {
        equals: 0,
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

  // Update the discount for the selected books
  const discount = await prisma.book.updateMany({
    where: { id: { in: bookIds } },
    data: { discount: discountPercentageNumber },
  });
  return NextResponse.json({ discount }, { status: 201 });
};

export { GET, POST };
