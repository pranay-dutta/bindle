import { stripe } from "@/lib/stripe"
import { Container, Heading, Progress, Span, Table } from "@chakra-ui/react"
import PaymentIntentTable from "./PaymentIntentTable"

export const dynamic = "force-dynamic"

/** This page displays balance and transaction history. */
const BalancePage = async () => {
  const balance = await stripe.balance.retrieve()
  const balanceAmount = balance.available[0]?.amount / 100 || 0
  const pendingBalanceAmount = balance.pending[0]?.amount / 100 || 0
  const colorPalette = "purple"

  const items = [
    {
      id: 1,
      name: "Incoming",
      color: `${colorPalette}.solid`,
      price: pendingBalanceAmount.toFixed(2),
    },
    {
      id: 2,
      name: "Available",
      color: `${colorPalette}.emphasized`,
      price: balanceAmount.toFixed(2),
    },
  ]

  return (
    <Container>
      <Heading my={5}>Balance</Heading>
      <Heading color={`${colorPalette}.fg`} size="md" mb={2}>
        {(balanceAmount + pendingBalanceAmount).toFixed(2) + " USD"}
      </Heading>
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
            <Table.ColumnHeader textAlign="left">Payment Type</Table.ColumnHeader>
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
      {/* Transacton history table */}
      <Heading mt={5}>Transaction History</Heading>
      <PaymentIntentTable />
    </Container>
  )
}

export default BalancePage
