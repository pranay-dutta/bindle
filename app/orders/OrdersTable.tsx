"use client";

import { Book, OrderItem } from "@/generated/prisma/client";
import { Grid, Presence, Table } from "@chakra-ui/react";
import { Fragment, useState } from "react";
import OrderCard from "./OrderCard";

interface Order {
  orderItems: ({ book: Book } & OrderItem)[];
  id: string;
  createdAt: Date;
  totalPrice: number;
  userId: string;
}
const OrdersTable = ({ orders }: { orders: Order[] }) => {
  const [openOrder, setOpenOrder] = useState<string | null>(null);
  const handleClick = (orderId: string) => {
    setOpenOrder((prev) => (prev === orderId ? null : orderId));
  };

  return (
    <Table.Root size={{ base: "sm", lg: "md" }} tableLayout="fixed" interactive>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Order Id</Table.ColumnHeader>
          <Table.ColumnHeader>Order Date</Table.ColumnHeader>
          <Table.ColumnHeader>Order Time</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Order Value</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {orders.map((order) => {
          const isOpen = openOrder === order.id;
          const borderBottom = isOpen ? "none" : "";
          return (
            <Fragment key={order.id}>
              {/* Initial row of information about orders */}
              <Table.Row
                cursor="pointer"
                key={order.id}
                onClick={() => handleClick(order.id)}
                bg={isOpen ? "gray.50" : ""}
                className="group"
              >
                <Table.Cell
                  borderBottom={borderBottom}
                  _groupHover={{ color: "orange.600" }}
                >
                  {order.id}
                </Table.Cell>
                <Table.Cell
                  borderBottom={borderBottom}
                  _groupHover={{ color: "orange.600" }}
                >
                  {order.createdAt.toLocaleDateString("en-IN")}
                </Table.Cell>
                <Table.Cell
                  borderBottom={borderBottom}
                  _groupHover={{ color: "orange.600" }}
                >
                  {order.createdAt.toLocaleTimeString("en-IN")}
                </Table.Cell>
                <Table.Cell
                  textAlign="end"
                  borderBottom={borderBottom}
                  _groupHover={{ color: "orange.600" }}
                >
                  ${order.totalPrice.toFixed(2)}
                </Table.Cell>
              </Table.Row>

              {/* Order items row of per order */}
              <Table.Row bg="none">
                <Table.Cell colSpan={4} p="0" border="none">
                  <Presence
                    present={isOpen}
                    animationName={{
                      _open: "slide-from-top, fade-in",
                      _closed: "slide-to-top, fade-out",
                    }}
                    animationDuration="moderate"
                  >
                    <Grid
                      gridTemplateColumns="repeat(auto-fill, minmax(300px, 1fr))"
                      gap="4"
                      py="2"
                    >
                      {order.orderItems.map((item) => (
                        <OrderCard key={item.id} item={item} />
                      ))}
                    </Grid>
                  </Presence>
                </Table.Cell>
              </Table.Row>
            </Fragment>
          );
        })}
      </Table.Body>
    </Table.Root>
  );
};

export default OrdersTable;
