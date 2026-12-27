import { ROUTES } from "@/constants"
import { stripe } from "@/lib/stripe"
import { formatPrice } from "@/utils/price"
import { Box, Button, Container, Flex, Grid, Heading, HStack, Stack, Text } from "@chakra-ui/react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Payment complete",
  description: "Your Bindle order and payment confirmation.",
}

interface SuccessProps {
  searchParams: Promise<{ session_id: string }>
}

export default async function Success({ searchParams }: SuccessProps) {
  const { session_id } = await searchParams
  if (!session_id) throw new Error("Please provide a valid session_id (`cs_test_...`)")

  // Retrieve the checkout session and purchased items in one request.
  const checkoutSession = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ["line_items", "payment_intent"],
  })
  const { line_items, amount_total } = checkoutSession

  // If the checkout session is still open, redirect to the checkout page.
  if (checkoutSession.status === "open") {
    return redirect(ROUTES.checkout)
  }

  if (checkoutSession.status === "complete") {
    return (
      <Box
        as="main"
        id="success"
        minH={{ base: "calc(100svh - 140px)", md: "calc(100svh - 80px)" }}
        display="flex"
        alignItems="center"
        bg="bg.canvas"
      >
        <Container
          maxW="6xl"
          px={{ base: 5, sm: 8 }}
          pt={{ base: 6, md: 8 }}
          pb={{ base: 10, md: 14 }}
        >
          <Grid
            templateColumns={{ base: "1fr", md: "minmax(0, 1fr) minmax(320px, 0.9fr)" }}
            templateAreas={{
              base: `"details" "illustration" "actions"`,
              md: `"details illustration" "actions illustration"`,
            }}
            alignItems="center"
            columnGap={{ md: 16, lg: 20 }}
            rowGap={{ base: 10, md: 6 }}
          >
            <Stack gridArea="details" gap={{ base: 6, md: 7 }} minW={0}>
              <Stack gap={3} align="flex-start" textAlign="left">
                <Heading
                  as="h1"
                  fontSize={{ base: "3xl", sm: "4xl" }}
                  fontWeight="normal"
                  letterSpacing="-0.035em"
                  lineHeight="1.12"
                  textWrap="balance"
                >
                  Payment complete
                </Heading>
                <Text color="fg.muted" fontSize="sm" lineHeight="tall" maxW="sm">
                  Your order is confirmed. Thank you for shopping with Bindle.
                </Text>
              </Stack>

              <Box
                as="section"
                aria-labelledby="order-details-title"
                bg={{ base: "#F5F5F4", _dark: "bg.panel" }}
                borderWidth="1px"
                borderColor="border.subtle"
                borderRadius="xl"
                overflow="hidden"
              >
                <Flex
                  align="center"
                  justify="space-between"
                  gap={4}
                  px={{ base: 4, sm: 6 }}
                  py={4}
                  borderBottomWidth="1px"
                  borderBottomColor="border.subtle"
                >
                  <Heading
                    id="order-details-title"
                    as="h2"
                    fontFamily="body"
                    fontSize="sm"
                    fontWeight="semibold"
                  >
                    Order details
                  </Heading>
                  <HStack gap={2} color={{ base: "#466B58", _dark: "#A7C5B2" }}>
                    <Box boxSize={1.5} rounded="full" bg="currentColor" />
                    <Text fontSize="sm">Paid</Text>
                  </HStack>
                </Flex>

                <Stack as="ul" gap={0} listStyleType="none" px={{ base: 4, sm: 6 }} py={1}>
                  {line_items?.data.map((item) => (
                    <Grid
                      as="li"
                      key={item.id}
                      templateColumns="minmax(0, 1fr) auto"
                      alignItems="start"
                      columnGap={5}
                      rowGap={1}
                      py={3}
                      borderBottomWidth="1px"
                      borderBottomColor="border.subtle"
                      _last={{ borderBottomWidth: 0 }}
                    >
                      <Text
                        fontSize="sm"
                        fontWeight="medium"
                        lineHeight="short"
                        overflowWrap="anywhere"
                      >
                        {item.description}
                      </Text>
                      <Text
                        gridRow="1 / span 2"
                        gridColumn={2}
                        alignSelf="center"
                        fontSize="sm"
                        fontWeight="medium"
                        textAlign="end"
                        whiteSpace="nowrap"
                      >
                        {formatPrice(item.amount_total / 100)}
                      </Text>
                      <Text color="fg.muted" fontSize="xs">
                        Quantity {item.quantity ?? 1}
                      </Text>
                    </Grid>
                  ))}
                </Stack>

                <Flex
                  align="center"
                  justify="space-between"
                  gap={5}
                  mx={{ base: 4, sm: 6 }}
                  py={4}
                  borderTopWidth="1px"
                  borderTopColor="border"
                >
                  <Text fontSize="sm" color="fg.muted">
                    Total paid
                  </Text>
                  <Text
                    fontFamily="heading"
                    fontSize="xl"
                    fontWeight="medium"
                    letterSpacing="-0.02em"
                  >
                    {formatPrice((amount_total ?? 0) / 100)}
                  </Text>
                </Flex>
              </Box>
            </Stack>

            <Flex gridArea="illustration" justify="center" align="center" aria-hidden="true">
              <Image
                src="/success.svg"
                alt=""
                width={400}
                height={600}
                sizes="(max-width: 767px) 280px, 400px"
                priority
                style={{ width: "100%", maxWidth: "400px", height: "auto" }}
              />
            </Flex>

            <Stack gridArea="actions" align={{ base: "center", md: "flex-start" }} gap={3}>
              <Stack
                direction={{ base: "column", sm: "row" }}
                gap={3}
                width={{ base: "full", sm: "auto" }}
              >
                <Button
                  asChild
                  size="md"
                  minW="36"
                  width={{ base: "full", sm: "auto" }}
                  borderRadius="lg"
                  bg={{ base: "#183B32", _dark: "#D9E7DE" }}
                  color={{ base: "white", _dark: "#183B32" }}
                  _hover={{ bg: { base: "#285447", _dark: "#E6EEE9" } }}
                >
                  <Link href={ROUTES.orders}>View orders</Link>
                </Button>
                <Button
                  asChild
                  size="md"
                  minW="36"
                  width={{ base: "full", sm: "auto" }}
                  variant="outline"
                  borderRadius="lg"
                  borderColor="border"
                  bg="transparent"
                  _hover={{ bg: "bg.subtle" }}
                >
                  <Link href={ROUTES.home}>Continue shopping</Link>
                </Button>
              </Stack>
              <Text color="fg.muted" fontSize="xs" textAlign={{ base: "center", md: "left" }}>
                You can find this purchase anytime in your order history.
              </Text>
            </Stack>
          </Grid>
        </Container>
      </Box>
    )
  }
}
