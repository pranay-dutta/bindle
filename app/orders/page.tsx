import { getSession } from "@/lib/betterauth/server";
import { prisma } from "@/lib/prisma";
import { Container, Heading, Stack } from "@chakra-ui/react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import OrdersTable from "./OrdersTable";

interface Props {
  searchParams: Promise<{
    sort_by?: "totalPrice" | "createdAt";
    order?: "asc" | "desc";
  }>;
}

const OrdersPage = async ({ searchParams }: Props) => {
  const session = await getSession();
  if (!session) return notFound();

  const { sort_by, order } = await searchParams;

  const orderBy = { [sort_by ?? "createdAt"]: order ?? "desc" };

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: { orderItems: { include: { book: true } } },
    orderBy: orderBy,
  });

  return (
    <Container mt={10}>
      <Stack>
        <Heading fontFamily="inherit">Orders</Heading>
        <OrdersTable orders={orders} />
      </Stack>
    </Container>
  );
};

export default OrdersPage;

export const metadata: Metadata = {
  title: "Orders",
  description: "View your orders and their details.",
};
