import { NextResponse } from "next/server";
import { headers } from "next/headers";

import { stripe } from "@/lib/stripe";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/betterauth/auth";
import { toNormalCase } from "@/utils";
import { getDiscountedPrice, priceToCents } from "@/utils/price";
import { CURRENCY } from "@/constants";

const POST = async () => {
  try {
    const headersList = await headers();
    const origin = headersList.get("origin");

    const authSession = await auth.api.getSession({
      headers: headersList,
    });

    if (!authSession)
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const cart = await prisma.cart.findUnique({
      where: { userId: authSession.user.id },
    });

    if (!cart)
      return NextResponse.json({ error: "No items in cart" }, { status: 404 });

    const items = await prisma.cartItem.findMany({
      where: { cartId: cart.id },
      include: { book: true },
    });

    const session = await stripe.checkout.sessions.create({
      line_items: items.map((item) => {
        return {
          price_data: {
            currency: CURRENCY,
            product_data: {
              name: toNormalCase(item.book.title),
            },
            unit_amount: priceToCents(
              getDiscountedPrice(item.book.price, item.book.discount),
            ),
          },
          quantity: item.quantity,
        };
      }),
      payment_intent_data: {
        metadata: {
          // pass meta data to identify the user and cart in the webhook
          userId: authSession.user.id,
          cartId: cart.id,
        },
      },
      mode: "payment",
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    });

    return NextResponse.redirect(session.url as string, 303);
  } catch (err) {
    if (err instanceof Error) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }

    return NextResponse.json({ error: "Unknown error" }, { status: 500 });
  }
};

export { POST };
