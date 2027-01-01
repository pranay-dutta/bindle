import BookImage from "@/components/bookimage/BookImage"
import BookPrice from "@/components/bookprice/BookPrice"
import RemoveFromCartButton from "@/components/buttons/RemoveFromCartButton"
import UpdateQuantity from "@/components/updatequantity/UpdateQuantity"
import { toNormalCase } from "@/utils"
import { Box, HStack, Text, VStack } from "@chakra-ui/react"
import { CartItemProps } from "./cartTypes"

/**
 * Single cart item component that displays book information, price, quantity handler and remove button
 */
const CartItem = ({ book, ...other }: CartItemProps) => {
  return (
    <HStack gap={8} flexDir={{ base: "column", md: "row" }}>
      {/* book information and price*/}
      <BookImage src={book.image} alt={book.title} />
      <HStack
        height="stretch"
        flex={1}
        justifyContent="space-between"
        flexDir={{ base: "column", md: "row" }}
      >
        <VStack height="stretch" justifyContent="space-between" alignItems="flex-start">
          <Box>
            <Text fontSize="md" fontWeight="medium">
              {toNormalCase(book.title)}
            </Text>
            <Text fontSize="small" color="fg.muted">
              {book.author}
            </Text>
          </Box>
          <BookPrice price={book.price} discount={book.discount} />
        </VStack>

        {/* remove button and quantity handler */}
        <VStack
          flexDir={{ base: "row-reverse", md: "column" }}
          height="stretch"
          justifyContent="space-between"
          alignItems="flex-end"
        >
          <RemoveFromCartButton itemId={other.id} />
          <UpdateQuantity
            cartId={other.cartId}
            cartItemId={other.id}
            quantity={other.quantity}
            size="xs"
          />
        </VStack>
      </HStack>
    </HStack>
  )
}
export default CartItem
