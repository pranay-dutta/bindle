import { stripe } from "@/lib/stripe";
import {
  Container,
  Text,
  Heading,
  Progress,
  Span,
  Table,
} from "@chakra-ui/react";

const getFormattedDate = (timestamp: number) => {
  const date = new Date(timestamp * 1000);
  return date.toLocaleDateString("en-GB"); // d/m/y format
};

const Balance = async () => {
  const balance = await stripe.balance.retrieve();
  const balanceAmount = balance.available[0]?.amount / 100 || 0;
  const pendingBalanceAmount = balance.pending[0]?.amount / 100 || 0;

  const paymentIntents = await stripe.paymentIntents.list({ limit: 10 });

  const colorPalette = "purple";

  const items = [
    {
      id: 1,
      color: `${colorPalette}.500`,
      name: "Incoming",
      price: pendingBalanceAmount.toFixed(2),
    },
    {
      id: 2,
      color: `${colorPalette}.300`,
      name: "Available",
      price: balanceAmount.toFixed(2),
    },
  ];

  return (
    <Container>
      <Heading my={5}>Balance</Heading>
      <Progress.Root
        value={pendingBalanceAmount}
        max={balanceAmount}
        colorPalette={colorPalette}
        variant="subtle"
      >
        <Progress.Track>
          <Progress.Range />
        </Progress.Track>
      </Progress.Root>

      {/* Balance and incoming balance indicators */}
      <Table.Root size="sm" my={5}>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader textAlign="left">
              Payment Type
            </Table.ColumnHeader>
            <Table.ColumnHeader textAlign="end">Amount</Table.ColumnHeader>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {items.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>
                <Span
                  display="inline-block"
                  bg={item.color}
                  width="12px"
                  height="12px"
                  rounded="xs"
                  mr={2}
                />
                {item.name}
              </Table.Cell>
              <Table.Cell fontWeight="medium" textAlign="end">
                ${item.price}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>

      <Heading my={5}>Transaction History</Heading>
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
          {paymentIntents.data.map((item) => (
            <Table.Row key={item.id}>
              <Table.Cell>
                <Text lineClamp={1} width="12ch" fontSize="xs" color="gray.700">
                  {item.id}
                </Text>
              </Table.Cell>
              <Table.Cell>
                {"$".concat((item.amount / 100).toFixed(2))}
              </Table.Cell>
              <Table.Cell>{item.status}</Table.Cell>
              <Table.Cell>{item.payment_method_types.join(", ")}</Table.Cell>
              <Table.Cell textAlign="end">
                {getFormattedDate(item.created)}
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </Container>
  );
};


export default Balance;
