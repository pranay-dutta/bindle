import { requireSession } from "@/lib/betterauth/server";
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

const POST = async (req: NextRequest) => {
  try {
    const session = await requireSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { bookId } = await req.json();

    // Validate bookId
    if (!bookId || typeof bookId !== "string") {
      return NextResponse.json({ error: "Invalid bookId" }, { status: 400 });
    }

    // Remove the discounted product from the database
    console.log("Revoking discounted product with bookId:", bookId);
    const result = await prisma.discount.deleteMany({
      where: {
        bookId,
      },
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
