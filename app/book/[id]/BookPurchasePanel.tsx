import BookPrice from "@/components/bookprice/BookPrice"
import AddToCartButton from "@/components/buttons/AddToCartButton"
import { formatPrice, getDiscountedPrice } from "@/utils/price"
import { Flex, Stack, Text } from "@chakra-ui/react"
import type { BookWithRelations } from "./bookActions"
import BookStoreFeatures from "./BookStoreFeatures"

/** Displays book purchase options and discount */
const BookPurchasePanel = ({ book }: { book: BookWithRelations }) => {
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

      <AddToCartButton
        book={book}
        size="lg"
        colorPalette="orange"
        variant="solid"
        w="full"
        minH={12}
        borderRadius="lg"
        px={8}
      />

      <BookStoreFeatures />
    </Stack>
  )
}

export default BookPurchasePanel
