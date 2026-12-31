import { requireSession } from "@/lib/betterauth/server";
import { getOrCreateCart } from "@/lib/cart";
import { NextRequest, NextResponse } from "next/server";
import {
  updateCartItemQty,
  deleteCartItem,
  updateOrCreateCartItem,
} from "@/lib/cartitem";

const POST = async (request: NextRequest) => {
  try {
    const { session } = await requireSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { bookId } = await request.json();
    const { id: cartId } = await getOrCreateCart(session.userId);

    const item = await updateOrCreateCartItem(cartId, bookId);

    return NextResponse.json({ item }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
};
const PATCH = async (request: NextRequest) => {
  try {
    const { session } = await requireSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { itemId, quantity } = await request.json();

    if (typeof itemId !== "string" || !itemId) {
      return NextResponse.json({ error: "Invalid itemId" }, { status: 400 });
    }

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 10) {
      return NextResponse.json(
        { error: "Quantity must be an integer between 1 and 10" },
        { status: 400 },
      );
    }

    const { id: cartId } = await getOrCreateCart(session.userId);
    const item = await updateCartItemQty(cartId, itemId, quantity);
    return NextResponse.json({ item }, { status: 200 });
  } catch (error) {
    console.error("Failed to update cart item quantity", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
};

const DELETE = async (request: NextRequest) => {
  try {
    const { session } = await requireSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id: cartId } = await getOrCreateCart(session.userId);
    const { itemId } = await request.json();

    const item = await deleteCartItem(cartId, itemId);

    return NextResponse.json(
      { message: "Item removed from cart", item },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
};

export { POST, DELETE, PATCH };
