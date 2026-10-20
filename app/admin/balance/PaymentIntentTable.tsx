"use client";

import { Badge, Box, Stack, Table, Text } from "@chakra-ui/react";
import { useState } from "react";
import { FaCreditCard } from "react-icons/fa";
import PaymentIntentPagination from "./PaymentIntentPagination";
import usePaymentIntent from "./usePaymentIntent";
import LinkPaymentProviderIcon from "./LinkPaymentProviderIcon";

const PaymentIntentTable = () => {
  const [page, setPage] = useState(1);
  const [cursors, setCursors] = useState<string[]>([]);

  const pageSize = 8;
  const starting_after = cursors[page - 1];

  const { data, hasMore } = usePaymentIntent(pageSize, starting_after);

  const getFormattedDate = (timestamp: number) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleDateString("en-GB");
  };

  const currencyIconMap: Record<string, string> = {
    usd: "$",
    inr: "₹",
  };
  const statusToColorMap: Record<string, string> = {
    succeeded: "green",
    processing: "yellow",
    canceled: "red",
    requires_action: "red",
    requires_payment_method: "red",
    requires_capture: "yellow",
    requires_confirmation: "yellow",
  };

  const getStatusColor = (status: string) => {
    return statusToColorMap[status] || "gray";
  };

  const onPageChange = (direction: "prev" | "next") => {
    if (direction === "prev" && page > 1) {
      setPage(page - 1);
    } else if (direction === "next" && hasMore) {
      setCursors((prev) => {
        const next = [...prev];
        next[page] = data[data.length - 1].id;
        return next;
      });

      setPage(page + 1);
    }
  };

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
                <Text lineClamp={1} width="12ch" fontSize="xs" color="gray.700">
                  {item.id}
                </Text>
              </Table.Cell>
              <Table.Cell>
                {currencyIconMap[item.currency.toLowerCase()] +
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
              <Table.Cell textAlign="end">
                {getFormattedDate(item.created)}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <PaymentIntentPagination
        page={page}
        hasMore={hasMore}
        onPageChange={onPageChange}
      />
    </Stack>
  );
};

export default PaymentIntentTable;
