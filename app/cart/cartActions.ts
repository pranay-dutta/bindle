"use server";

import { prisma } from "@/lib/prisma";

export const createOrder = async (userId: string) => {
  const cart = await prisma.cart.findFirst({
    where: { userId },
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
      userId: userId,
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

  return order;
};
