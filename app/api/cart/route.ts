"use server";

import { requireSession } from "@/lib/betterauth/server";
import { getOrCreateCart, clearCart } from "@/lib/cart";
import { getAllCartItems } from "@/lib/cartitem";
import { NextResponse } from "next/server";

const GET = async () => {
  try {
    const session = await requireSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const cart = await getOrCreateCart(session.user.id);
    const items = await getAllCartItems(cart.id);

    return NextResponse.json({ items }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
};

const POST = async () => {
  try {
    const session = await requireSession();
    if (!session)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const cart = await getOrCreateCart(session.user.id);
    const cartItems = await clearCart(cart.id);

    return NextResponse.json(
      { message: "Cart cleared", cartItems },
      { status: 200 },
    );
  } catch {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
};

export { GET, POST };
