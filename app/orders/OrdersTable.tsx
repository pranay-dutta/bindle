"use client";

import { Book, OrderItem } from "@/interfaces";
import { Grid, HStack, Presence, ScrollArea, Table } from "@chakra-ui/react";
import { Fragment, useState } from "react";
import OrderCard from "./OrderCard";
import type { BoxProps } from "@chakra-ui/react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/dist/client/components/navigation";
import { BiDownArrowAlt } from "react-icons/bi";
import { DATE_LOCALE } from "@/constants";

interface Order {
  orderItems: ({ book: Book } & OrderItem)[];
  id: string;
  createdAt: Date;
  totalPrice: number;
  userId: string;
}
interface Props extends BoxProps {
  orders: Order[];
}

type SortBy = "totalPrice" | "createdAt";
interface Filter {
  sort_by: SortBy;
  value: "asc" | "desc";
}
const OrdersTable = ({ orders, ...rest }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<Filter | null>(null);

  const handleFilterChange = (sortBy: SortBy) => {
    const newFilter: Filter = {
      sort_by: sortBy,
      value: filter?.value === "asc" ? "desc" : "asc",
    };
    setFilter(newFilter);

    const params = new URLSearchParams(searchParams.toString());
    params.set("sort_by", newFilter.sort_by);
    params.set("order", newFilter.value);

    router.push(`${pathname}?${params.toString()}`);
  };

  const [openOrder, setOpenOrder] = useState<string | null>(null);
  const handleClick = (orderId: string) => {
    setOpenOrder((prev) => (prev === orderId ? null : orderId));
  };

  return (
    <ScrollArea.Root size="sm" height="2xl" pr="4" {...rest}>
      <ScrollArea.Viewport>
        <ScrollArea.Content>
          <Table.Root
            size={{ base: "sm", lg: "md" }}
            tableLayout="fixed"
            interactive
            stickyHeader
          >
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Order Id</Table.ColumnHeader>
                <Table.ColumnHeader
                  _hover={{ cursor: "pointer", color: "orange.600" }}
                  onClick={() => handleFilterChange("createdAt")}
                >
                  <HStack justifyContent="flex-start">
                    Order Date
                    {filter &&
                      filter.sort_by === "createdAt" &&
                      (filter.value === "asc" ? (
                        <BiDownArrowAlt />
                      ) : (
                        <BiDownArrowAlt
                          style={{ transform: "rotate(180deg)" }}
                        />
                      ))}
                  </HStack>
                </Table.ColumnHeader>
                <Table.ColumnHeader>Order Time</Table.ColumnHeader>
                <Table.ColumnHeader
                  _hover={{ cursor: "pointer", color: "orange.600" }}
                  onClick={() => handleFilterChange("totalPrice")}
                  textAlign="end"
                >
                  <HStack justifyContent="flex-end">
                    Order Value
                    {filter &&
                      filter.sort_by === "totalPrice" &&
                      (filter.value === "asc" ? (
                        <BiDownArrowAlt />
                      ) : (
                        <BiDownArrowAlt
                          style={{ transform: "rotate(180deg)" }}
                        />
                      ))}
                  </HStack>
                </Table.ColumnHeader>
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
                        {order.createdAt.toLocaleDateString(DATE_LOCALE)}
                      </Table.Cell>
                      <Table.Cell
                        borderBottom={borderBottom}
                        _groupHover={{ color: "orange.600" }}
                      >
                        {order.createdAt.toLocaleTimeString(DATE_LOCALE)}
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
                            p={4}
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
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar />
    </ScrollArea.Root>
  );
};

export default OrdersTable;
