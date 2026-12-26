import { toNormalCase } from "@/utils"
import { formatPrice, getDiscountedPrice } from "@/utils/price"
import { Box, Heading, HStack, Separator, Span, Text, VStack } from "@chakra-ui/react"
import { MyOrderProps } from "./cartTypes"
import CheckoutButton from "./CheckoutButton"
import EmptyCart from "./EmptyCart"
import ScrollableContainer from "./ScrollableContainer"

/**
 * Shows all the items in the user's order and its price information and total with checkout functionality.
 */
const MyOrder = async ({ items }: MyOrderProps) => {
  const total = items.reduce(
    (total, item) =>
      total + getDiscountedPrice(item.book.price, item.book.discount) * item.quantity,
    0
  )

  return (
    <Box height="full">
      <Heading my={6}>
        My <Span color="orange.fg">Order</Span>
      </Heading>

      <VStack
        height="2xl"
        gap={2}
        p={6}
        border="1px solid"
        borderColor="orange.subtle"
        transition="all 0.2s ease-in-out"
        _hover={{ bg: "orange.subtle/20" }}
      >
        {/* Order items name and price */}
        <ScrollableContainer size="sm" width="full" display="flex" flexDirection="column" pr={6}>
          {items.map((item) => (
            <HStack key={item.id} justifyContent="space-between" width="full">
              <Text color="fg" fontSize="sm">
                {item.quantity} <Span color="orange.bg">x</Span> {toNormalCase(item.book.title)}
              </Text>
              <Text color="orange.bg" fontWeight="bold">
                {formatPrice(
                  getDiscountedPrice(item.book.price, item.book.discount) * item.quantity
                )}
              </Text>
            </HStack>
          ))}
          {items.length === 0 && <EmptyCart />}
          <Separator />
        </ScrollableContainer>
        <Text
          display="flex"
          fontSize="xl"
          fontWeight="bold"
          width="full"
          justifyContent="space-between"
          color="fg"
          bg="bg.subtle"
          rounded="sm"
          px={3}
          py={1}
        >
          <Span>Total </Span>
          {formatPrice(total)}
        </Text>
        <CheckoutButton />
      </VStack>
    </Box>
  )
}
export default MyOrder
