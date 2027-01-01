import { toNormalCase } from "@/utils"
import { formatPrice, getDiscountedPrice } from "@/utils/price"
import { Box, Heading, HStack, Separator, Span, Text, VStack } from "@chakra-ui/react"
import { MyOrderProps } from "./cartTypes"
import CheckoutButton from "./CheckoutButton"
import EmptyCart from "./EmptyCart"
import ScrollableContainer from "./ScrollableContainer"
import AddressCard from "../addresses/AddressCard"
import { getDefaultAddress } from "@/lib/address"

/**
 * Shows all the items in the user's order and its price information and total with checkout functionality.
 */
const MyOrder = async ({ items }: MyOrderProps) => {
  const total = items.reduce(
    (total, item) =>
      total + getDiscountedPrice(item.book.price, item.book.discount) * item.quantity,
    0
  )
  const defaultAddress = await getDefaultAddress()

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
        {!defaultAddress && (
          <Text color="red.500" fontSize="sm" textAlign="center">
            Please add a default address to proceed with checkout.
          </Text>
        )}
        {defaultAddress && (
          <AddressCard
            address={{ ...defaultAddress }}
            rest={{
              width: "full",
              outline: "none",
              border: "none",
              bg: "bg.subtle",
              height: "full",
              maxHeight: "fit-content",
            }}
          />
        )}
        <CheckoutButton disabled={!defaultAddress} />
      </VStack>
    </Box>
  )
}
export default MyOrder
