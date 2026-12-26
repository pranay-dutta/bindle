import type { BoxProps } from "@chakra-ui/react"
import type {
  Book,
  Order as PrismaOrder,
  OrderItem as PrismaOrderItem,
} from "@/generated/prisma/browser"

export type OrdersPageProps = {
  searchParams: Promise<{ sort_by?: SortBy }>
}

export type Order = {
  id: string
  createdAt: Date
  totalPrice: number
  userId: string
}

export type OrderItemWithBook = Omit<PrismaOrderItem, "price"> & {
  price: number
  book: Book
}

export type OrderWithItems = Order & {
  orderItems: OrderItemWithBook[]
}

type PrismaOrderWithItems = PrismaOrder & {
  orderItems: (PrismaOrderItem & { book: Book })[]
}

/** Converts Prisma Decimal fields on an order into plain numbers for Client Components. */
export const serializeOrder = (order: PrismaOrder): Order => {
  const { totalPrice, ...rest } = order
  return { ...rest, totalPrice: totalPrice.toNumber() }
}

/** Converts an order and its items into Client Component-safe data. */
export const serializeOrderWithItems = (order: PrismaOrderWithItems): OrderWithItems => {
  const { totalPrice, orderItems, ...rest } = order
  return {
    ...rest,
    totalPrice: totalPrice.toNumber(),
    orderItems: orderItems.map(({ price, ...item }) => ({
      ...item,
      price: price.toNumber(),
    })),
  }
}

export type OrdersTableProps = BoxProps & {
  orders: OrderWithItems[]
}
export type OrderCardProps = {
  item: OrderItemWithBook
}

export type SortField = "totalPrice" | "createdAt"
export type SortOrder = "asc" | "desc"
export type SortBy = `${SortField}.${SortOrder}`
