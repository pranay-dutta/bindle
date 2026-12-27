import { Badge, Box, Flex, Heading, Stack, Text } from "@chakra-ui/react"
import { BookOverview } from "./bookTypes"

/** Displays the book summary including title, author, and NYT bestseller badge */
const BookSummary = ({ book, title }: BookOverview) => (
  <Stack gap={{ base: 5, md: 6 }}>
    {book.nytBook && (
      <Flex align="center" gap={3} flexWrap="wrap">
        <Badge colorPalette="orange" variant="subtle" size="md" borderRadius="full" px={3} py={1}>
          {book.nytBook.rank ? `#${book.nytBook.rank} NYT bestseller` : "NYT bestseller"}
        </Badge>
        <Text fontSize="sm" color="fg.muted">
          {book.nytBook.list.list_name}
          {book.nytBook.weeksOnList ? `, ${book.nytBook.weeksOnList} weeks on the list` : ""}
        </Text>
      </Flex>
    )}

    <Box>
      <Heading
        as="h1"
        maxW="15ch"
        fontFamily="body"
        fontSize={{ base: "4xl", sm: "5xl" }}
        fontWeight="semibold"
        letterSpacing="-0.05em"
        lineHeight="1.08"
        textWrap="balance"
      >
        {title}
      </Heading>
      <Text
        mt={4}
        fontFamily="heading"
        fontSize={{ base: "xl", md: "2xl" }}
        fontStyle="italic"
        color="fg.muted"
      >
        by {book.author}
      </Text>
    </Box>
  </Stack>
)

export default BookSummary
