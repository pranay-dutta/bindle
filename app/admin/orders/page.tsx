import { serializeOrder } from "@/app/orders"
import { Container, Flex, Heading, Stack } from "@chakra-ui/react"
import AdminOrdersTable from "../components/AdminOrdersTable"
import ChakraPagination from "../components/ChakraPagination"
import { retrieveFilteredOrders } from "./ordersActions"
import { AdminOrdersPageProps } from "./ordersTypes"

const AdminOrdersPage = async ({ searchParams }: AdminOrdersPageProps) => {
  const { page, sort_by, order } = await searchParams
  const currentPage = Number(page) || 1
  const PAGE_SIZE = 10

  const sortOrder = sort_by ? (order === "desc" ? "desc" : "asc") : "desc"
  const sortField = sort_by || "createdAt"
  const orderBy = { [sortField]: sortOrder }

  const { orders, orderCount } = await retrieveFilteredOrders(currentPage, PAGE_SIZE, orderBy)

  return (
    <Container my={8}>
      <Flex direction="column" gap={4}>
        <Stack width="full" gap={5}>
          <Heading size="xl">Orders</Heading>
          <AdminOrdersTable items={orders.map(serializeOrder)} />
        </Stack>
        <ChakraPagination count={orderCount} page={currentPage} pageSize={PAGE_SIZE} />
      </Flex>
    </Container>
  )
}

export default AdminOrdersPage
