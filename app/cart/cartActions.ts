"use server"

import { prisma } from "@/lib/prisma"
import { getDiscountedPrice } from "@/utils/price"

export const createOrder = async (userId: string) => {
  const cart = await prisma.cart.findFirst({
    where: { userId },
    include: { items: { include: { book: true } } },
  })

  if (!cart) throw new Error("Cart not found")

  const cartItems = cart.items
  const orderItems = cartItems.map((item) => ({
    bookId: item.bookId,
    quantity: item.quantity,
    price: getDiscountedPrice(item.book.price, item.book.discount),
  }))

  const totalPrice = orderItems.reduce((total, item) => total + item.quantity * item.price, 0)

  const order = await prisma.order.create({
    data: {
      userId: userId,
      totalPrice: totalPrice,
      orderItems: {
        create: orderItems,
      },
    },
  })

  return order
}
