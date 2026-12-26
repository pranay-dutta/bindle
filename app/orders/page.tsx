import { getSession } from "@/lib/betterauth/server"
import { prisma } from "@/lib/prisma"
import { Container, Heading, Stack } from "@chakra-ui/react"
import { Metadata } from "next"
import { notFound } from "next/navigation"
import { OrdersPageProps, serializeOrderWithItems } from "."
import OrdersTable from "./OrdersTable"

//User orders page, displays all orders for the logged in user
const OrdersPage = async ({ searchParams }: OrdersPageProps) => {
  const session = await getSession()
  if (!session) return notFound()

  const { sort_by } = await searchParams

  const [field, order] = (sort_by ?? "createdAt.desc").split(".")
  const orderBy = { [field]: order }

  const orders = (
    await prisma.order.findMany({
      where: { userId: session.user.id },
      include: { orderItems: { include: { book: true } } },
      orderBy: orderBy,
    })
  ).map(serializeOrderWithItems)

  return (
    <Container mt={10}>
      <Stack>
        <Heading>Orders</Heading>
        <OrdersTable orders={orders} />
      </Stack>
    </Container>
  )
}

export default OrdersPage

export const metadata: Metadata = {
  title: "Orders",
  description: "View your orders and their details.",
}
