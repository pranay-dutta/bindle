import { prisma } from "@/lib/prisma"

/** Retrieves filtered orders from the database based on the provided parameters. */
const retrieveFilteredOrders = async (
  currentPage: number,
  PAGE_SIZE: number,
  orderBy: { [x: string]: string }
) => {
  const [orders, orderCount] = await Promise.all([
    prisma.order.findMany({
      take: PAGE_SIZE,
      skip: (currentPage - 1) * PAGE_SIZE,
      orderBy: orderBy,
    }),
    prisma.order.count(),
  ])
  return { orders, orderCount }
}

export { retrieveFilteredOrders }
