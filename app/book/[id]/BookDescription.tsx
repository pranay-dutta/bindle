import { Text } from "@chakra-ui/react"
import type { BookWithRelations } from "./bookActions"

/** Display the book description */
const BookDescription = ({ book }: { book: BookWithRelations }) => (
  <Text
    maxW="62ch"
    fontFamily="heading"
    color="fg.muted"
    fontSize={{ base: "lg", md: "xl" }}
    lineHeight="1.8"
    whiteSpace="pre-line"
  >
    {book.description ?? "A full description for this book is not available yet."}
  </Text>
)

export default BookDescription
