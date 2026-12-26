import { CURRENCY_SYMBOLS, ROUTES, SELECTED_CURRENCY } from "@/constants"
import { Box, Button, Container, Flex, Heading, HStack, Text } from "@chakra-ui/react"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"
import { stripe } from "../../lib/stripe"

interface SuccessProps {
  searchParams: Promise<{ session_id: string }>
}

export default async function Success({ searchParams }: SuccessProps) {
  const { session_id } = await searchParams
  if (!session_id) throw new Error("Please provide a valid session_id (`cs_test_...`)")

  // Retrieve the checkout session from Stripe
  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id)
  const { line_items, amount_total } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  })

  // If the checkout session is still open, redirect to the checkout page
  if (checkoutSession.status === "open") {
    return redirect(ROUTES.checkout)
  }

  // If the checkout session is complete, display the success page
  if (checkoutSession.status === "complete") {
    return (
      <Container>
        <HStack mt={30} gap={34} justifyContent="center" alignItems="center">
          <Flex
            as="section"
            id="success"
            direction="column"
            alignItems="flex-start"
            gap={4}
            pb={16}
          >
            <Heading>Payment Successful</Heading>
            <Text>
              Thank you for choosing our service. Your payment has been processed successfully.
            </Text>

            {/* Line items - items that got purchased */}
            <Heading size="sm">Items Purchased</Heading>
            <Box fontSize="sm" color="fg">
              {line_items?.data.map((item) => (
                <Text key={item.id}>
                  {item.description} - {item.quantity} x {CURRENCY_SYMBOLS[SELECTED_CURRENCY]}
                  {item.price?.unit_amount && item.price.unit_amount / 100}
                </Text>
              ))}
            </Box>
            <Box color="fg.muted">
              Total: {CURRENCY_SYMBOLS[SELECTED_CURRENCY]}
              {amount_total && amount_total / 100}
            </Box>
            <HStack>
              <Link href={ROUTES.root}>
                <Button colorPalette="orange">Continue Shopping</Button>
              </Link>
              <Link href={ROUTES.orders}>
                <Button variant="outline" colorPalette="orange">
                  View Orders
                </Button>
              </Link>
            </HStack>
          </Flex>
          <Image src="/success.svg" alt="Success" width={400} height={400} loading="eager" />
        </HStack>
      </Container>
    )
  }
}
