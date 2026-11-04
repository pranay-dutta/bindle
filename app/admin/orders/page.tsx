import { prisma } from "@/lib/prisma";
import { Container, Flex, Heading, Stack } from "@chakra-ui/react";
import AdminOrdersTable from "../components/AdminOrdersTable";
import ChakraPagination from "../components/ChakraPagination";

interface Props {
  searchParams: Promise<{
    page?: string;
    sort_by?: "createdAt" | "totalPrice" | "userId";
    order?: "asc" | "desc";
  }>;
}
const PAGE_SIZE = 10;
const AdminOrdersPage = async ({ searchParams }: Props) => {
  const { page, sort_by, order } = await searchParams;
  const currentPage = Number(page) || 1;

  const orderBy = sort_by
    ? { [sort_by]: order ?? "asc" }
    : { createdAt: "desc" as const };

  const [orders, totalOrders] = await Promise.all([
    prisma.order.findMany({
      take: PAGE_SIZE,
      skip: (currentPage - 1) * PAGE_SIZE,
      orderBy: orderBy,
    }),
    prisma.order.count(),
  ]);

  return (
    <Container my={8}>
      <Flex direction="column" gap={4}>
        <Stack width="full" gap={5}>
          <Heading size="xl" fontFamily="inherit">
            Orders
          </Heading>
          <AdminOrdersTable items={orders} />
        </Stack>
        <ChakraPagination
          count={totalOrders}
          page={currentPage}
          pageSize={PAGE_SIZE}
        />
      </Flex>
    </Container>
  );
};

export default AdminOrdersPage;