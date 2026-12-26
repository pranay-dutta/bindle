"use client"

import { SELECTED_CURRENCY, CURRENCY_SYMBOLS, DATE_LOCALE } from "@/constants"
import { Grid, HStack, Presence, ScrollArea, Table } from "@chakra-ui/react"
import { usePathname, useRouter, useSearchParams } from "next/dist/client/components/navigation"
import { Fragment, useState } from "react"
import { BiDownArrowAlt } from "react-icons/bi"
import { OrdersTableProps, SortBy, SortField, SortOrder } from "."
import OrderCard from "./OrderCard"

/** Table component to display orders in a table format with sorting and expandable order items */
const OrdersTable = ({ orders, ...rest }: OrdersTableProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  /** Set a new sort option for the orders table */
  const setSortParameter = (field: SortField) => {
    const params = new URLSearchParams(searchParams.toString())

    const currentSort = params.get("sort_by")
    const newOrder: SortOrder =
      currentSort?.startsWith(field) && currentSort.endsWith(".asc") ? "desc" : "asc"

    const newSort: SortBy = `${field}.${newOrder}`

    params.set("sort_by", newSort)
    router.push(`${pathname}?${params.toString()}`)
  }

  /** State to track which order is currently open to show its items */
  const [openOrder, setOpenOrder] = useState<string | null>(null)
  const handleClick = (orderId: string) => {
    setOpenOrder((prev) => (prev === orderId ? null : orderId))
  }

  const tableHeaders: { label: string; field: SortField }[] = [
    { label: "Order Date", field: "createdAt" },
    { label: "Order Value", field: "totalPrice" },
  ]

  return (
    <ScrollArea.Root size="sm" height="2xl" pr="4" {...rest}>
      <ScrollArea.Viewport>
        <ScrollArea.Content>
          <Table.Root size={{ base: "sm", lg: "md" }} tableLayout="fixed" interactive stickyHeader>
            <Table.Header>
              <Table.Row>
                <Table.ColumnHeader>Order Id</Table.ColumnHeader>

                {tableHeaders.map(({ label, field }) => {
                  const currentSort = searchParams.get("sort_by")
                  const isActive = currentSort?.startsWith(`${field}.`)
                  const isAsc = currentSort?.endsWith(".asc")

                  return (
                    <Table.ColumnHeader
                      key={field}
                      _hover={{ cursor: "pointer", color: "orange.fg" }}
                      onClick={() => setSortParameter(field)}
                    >
                      <HStack>
                        {label}
                        {isActive && (
                          <BiDownArrowAlt
                            style={{ transform: isAsc ? undefined : "rotate(180deg)" }}
                          />
                        )}
                      </HStack>
                    </Table.ColumnHeader>
                  )
                })}
                <Table.ColumnHeader textAlign="end">Order Time</Table.ColumnHeader>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              {orders.map((order) => {
                const isOpen = openOrder === order.id
                const borderBottom = isOpen ? "none" : ""
                return (
                  <Fragment key={order.id}>
                    {/* Initial row of information about orders */}
                    <Table.Row
                      cursor="pointer"
                      key={order.id}
                      onClick={() => handleClick(order.id)}
                      bg={isOpen ? "bg.subtle" : ""}
                      className="group"
                    >
                      <Table.Cell borderBottom={borderBottom} _groupHover={{ color: "orange.fg" }}>
                        {order.id}
                      </Table.Cell>
                      <Table.Cell borderBottom={borderBottom} _groupHover={{ color: "orange.fg" }}>
                        {order.createdAt.toLocaleDateString(DATE_LOCALE)}
                      </Table.Cell>
                      <Table.Cell
                        textAlign="left"
                        fontWeight="bold"
                        borderBottom={borderBottom}
                        _groupHover={{ color: "orange.fg" }}
                        color="orange.600"
                      >
                        {CURRENCY_SYMBOLS[SELECTED_CURRENCY]}
                        {order.totalPrice.toFixed(2)}
                      </Table.Cell>
                      <Table.Cell
                        textAlign="end"
                        borderBottom={borderBottom}
                        _groupHover={{ color: "orange.fg" }}
                      >
                        {order.createdAt.toLocaleTimeString(DATE_LOCALE)}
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
                )
              })}
            </Table.Body>
          </Table.Root>
        </ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar />
    </ScrollArea.Root>
  )
}

export default OrdersTable
