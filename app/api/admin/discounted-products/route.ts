import { requireAdmin } from "@/lib/betterauth/server";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

const POST = async (req: NextRequest) => {
  try {
    const session = await requireAdmin();
    if (!session)
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });

    const { bookId } = await req.json();

    // Validate bookId
    if (!bookId || typeof bookId !== "string") {
      return NextResponse.json({ error: "Invalid bookId" }, { status: 400 });
    }

    const result = await prisma.book.updateMany({
      where: { id: bookId, discount: { gt: 0 } },
      data: { discount: 0 },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { error: "Discounted product not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      { message: "Discounted product revoked successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Failed to revoke discounted product:", error);

    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
};

export { POST };
