import BookPrice from "@/components/bookprice/BookPrice"
import AddToCartButton from "@/components/buttons/AddToCartButton"
import UpdateQuantity from "@/components/updatequantity/UpdateQuantity"
import { requireSession } from "@/lib/betterauth/server"
import { getOrCreateCart } from "@/lib/cart"
import { getCartItemId, getCartItemQty } from "@/lib/cartitem"
import { formatPrice, getDiscountedPrice } from "@/utils/price"
import { Flex, HStack, Stack, Text } from "@chakra-ui/react"
import { type BookWithRelations } from "./bookActions"
import BookStoreFeatures from "./BookStoreFeatures"

/** Displays book purchase options and discount */
const BookPurchasePanel = async ({ book }: { book: BookWithRelations }) => {
  const { user } = await requireSession()
  const cart = await getOrCreateCart(user.id)
  const quantity = await getCartItemQty(cart.id, book.id)
  const cartItemId = await getCartItemId(cart.id, book.id)
  const price = getDiscountedPrice(book.price, book.discount)

  return (
    <Stack gap={6} mt={{ base: 1, md: 2 }} maxW={{ base: "full", sm: "24rem" }}>
      <Flex align="baseline" gap={3} flexWrap="wrap">
        <BookPrice
          price={book.price}
          discount={book.discount}
          fontFamily="heading"
          fontSize="4xl"
        />
        {book.discount > 0 && (
          <Text color="fg.muted" fontSize="sm">
            You save {formatPrice(book.price - price)}
          </Text>
        )}
      </Flex>

      <HStack>
        <AddToCartButton
          book={book}
          size="md"
          colorPalette="orange"
          variant="solid"
          minH={11}
          borderRadius="lg"
          px={8}
        />
        <UpdateQuantity
          cartId={cart.id}
          cartItemId={cartItemId || "0"}
          quantity={quantity}
          size="md"
        />
      </HStack>

      <BookStoreFeatures />
    </Stack>
  )
}

export default BookPurchasePanel
