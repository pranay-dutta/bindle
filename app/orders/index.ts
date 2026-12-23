import type { BoxProps } from "@chakra-ui/react"
import { Book, OrderItem } from "@/interfaces"

type Order = {
  orderItems: ({ book: Book } & OrderItem)[]
  id: string
  createdAt: Date
  totalPrice: number
  userId: string
}

export type OrdersPageProps = {
  searchParams: Promise<{ sort_by?: SortBy }>
}

export type OrdersTableProps = BoxProps & {
  orders: Order[]
}
export type OrderCardProps = {
  item: { book: Book } & OrderItem
}

export type SortField = "totalPrice" | "createdAt"
export type SortOrder = "asc" | "desc"
export type SortBy = `${SortField}.${SortOrder}`
