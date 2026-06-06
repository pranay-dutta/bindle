"use server";
import { auth } from "@/lib/betterauth/auth";
import { clearCart } from "@/lib/cart";
import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export const createOrder = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) throw new Error("User not authenticated");
  const user = session.user;

  const cart = await prisma.cart.findFirst({
    where: { userId: user.id },
    include: { items: { include: { book: true } } },
  });
  if (!cart) throw new Error("Cart not found");

  const cartItems = cart.items;
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.quantity * item.book.price,
    0,
  );

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      totalPrice: totalPrice,
      orderItems: {
        create: cartItems.map((item) => ({
          bookId: item.bookId,
          quantity: item.quantity,
          price: item.book.price,
        })),
      },
    },
  });

  // Clear the cart after creating the order
  if (order) await clearCart(cart.id);
  return order;
};
