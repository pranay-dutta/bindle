import { Book } from "@/interfaces"
import { toNormalCase } from "@/utils"
import { Box, HStack, VStack } from "@chakra-ui/react"
import Link from "next/link"
import BookImage from "../bookimage/BookImage"
import AddToCartButton from "../buttons/AddToCartButton"

const HorizontalCard = ({ book }: { book: Book }) => {
  return (
    <Box borderRadius="none" p={2}>
      <HStack gap={4}>
        <Box>
          <BookImage src={book.image} alt={book.title} />
        </Box>
        <VStack alignItems="flex-start" gap={1}>
          <Box fontWeight={600} lineClamp={1}>
            <Link href={`/book/${book.id}`}>{toNormalCase(book.title)}</Link>
          </Box>
          <Box fontSize="sm" color="fg.muted">
            {book.author}
          </Box>
          <AddToCartButton book={book} />
        </VStack>
      </HStack>
    </Box>
  )
}
export default HorizontalCard
