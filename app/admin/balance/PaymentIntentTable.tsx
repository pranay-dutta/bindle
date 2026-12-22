"use client"

import { CURRENCY_SYMBOLS } from "@/constants"
import { Badge, Box, Stack, Table, Text } from "@chakra-ui/react"
import { useState } from "react"
import { FaCreditCard } from "react-icons/fa"
import LinkPaymentProviderIcon from "./LinkPaymentProviderIcon"
import PaymentIntentPagination from "./PaymentIntentPagination"
import usePaymentIntent from "./usePaymentIntent"

/** Component to display a table of payment intents with pagination. */
const PaymentIntentTable = () => {
  const [page, setPage] = useState(1)
  const [cursors, setCursors] = useState<string[]>([])

  const pageSize = 8
  const starting_after = cursors[page - 1]

  /** Fetches payment intents from the server and updates the state with the retrieved data. */
  const { data, hasMore } = usePaymentIntent(pageSize, starting_after)

  /** Formats a timestamp into a readable date string. */
  const getFormattedDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000)
    return date.toLocaleDateString("en-GB")
  }

  const statusToColorMap: Record<string, string> = {
    succeeded: "green",
    processing: "yellow",
    canceled: "red",
    requires_action: "red",
    requires_payment_method: "red",
    requires_capture: "yellow",
    requires_confirmation: "yellow",
  }

  /** Returns the color associated with a given payment intent status. */
  const getStatusColor = (status: string) => {
    return statusToColorMap[status] || "gray"
  }

  /** Handles page change for pagination. */
  const onPageChange = (direction: "prev" | "next") => {
    if (direction === "prev" && page > 1) {
      setPage(page - 1)
    } else if (direction === "next" && hasMore) {
      setCursors((prev) => {
        const next = [...prev]
        next[page] = data[data.length - 1].id
        return next
      })

      setPage(page + 1)
    }
  }

  return (
    <Stack>
      <Table.Root size="sm" my={5}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>Id</Table.ColumnHeader>
            <Table.ColumnHeader>Amount</Table.ColumnHeader>
            <Table.ColumnHeader>Status</Table.ColumnHeader>
            <Table.ColumnHeader>Payment Method</Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">Date</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {data.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>
                <Text lineClamp={1} width="12ch" fontSize="xs" color="fg">
                  {item.id}
                </Text>
              </Table.Cell>
              <Table.Cell>
                {CURRENCY_SYMBOLS[item.currency.toLowerCase()] +
                  " " +
                  (item.amount / 100).toFixed(2)}
              </Table.Cell>
              <Table.Cell>
                <Badge colorPalette={getStatusColor(item.status)}>
                  {item.status[0].toUpperCase() + item.status.slice(1)}
                </Badge>
              </Table.Cell>
              <Table.Cell>
                {item.payment_method_types.join(", ") == "card" ? (
                  <Box display="inline-flex" alignItems="center">
                    <FaCreditCard color="purple" size={16} />
                    <Text ml={1} fontSize="sm">
                      Card
                    </Text>
                  </Box>
                ) : (
                  <Box display="inline-flex" alignItems="center">
                    <LinkPaymentProviderIcon />
                    <Text ml={1} fontSize="sm">
                      Link
                    </Text>
                  </Box>
                )}
              </Table.Cell>
              <Table.Cell textAlign="end">{getFormattedDate(item.created)}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      {/* Pagination controls */}
      <PaymentIntentPagination page={page} hasMore={hasMore} onPageChange={onPageChange} />
    </Stack>
  )
}

export default PaymentIntentTable
