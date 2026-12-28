import { prisma } from "@/lib/prisma"

/** Fetches user information, including addresses and orders, from the database using Prisma.  */
export const getUserDetailsWithOrders = async (userId: string) => {
  return await prisma.user.findUnique({
    where: { id: userId },
    include: {
      orders: { include: { orderItems: { include: { book: true } } } },
      addresses: true,
    },
  })
}
