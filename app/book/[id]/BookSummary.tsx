import { Badge, Box, Heading, HStack, Text } from "@chakra-ui/react";
import type { BookWithRelations } from "./book-data";

interface Props {
  book: BookWithRelations;
  title: string;
}

const BookSummary = ({ book, title }: Props) => (
  <>
    <Box>
      {book.nytBook && (
        <HStack gap={2} mb={3} flexWrap="wrap">
          <Badge colorPalette="orange" size="sm">
            NYT Bestseller
          </Badge>
          {book.nytBook.rank && (
            <Badge variant="subtle" size="sm">
              #{book.nytBook.rank} in {book.nytBook.list.list_name}
            </Badge>
          )}
          {book.nytBook.weeksOnList && (
            <Badge variant="subtle" size="sm">
              {book.nytBook.weeksOnList} weeks on list
            </Badge>
          )}
        </HStack>
      )}

      <Heading
        as="h1"
        fontFamily="inherit"
        fontSize={{ base: "3xl", md: "4xl" }}
        lineHeight="1.15"
      >
        {title}
      </Heading>
      <Text mt={2} fontSize={{ base: "md", md: "lg" }} color="fg.muted">
        by{" "}
        <Text as="span" fontWeight="semibold" color="fg">
          {book.author}
        </Text>
      </Text>
    </Box>

    <Box
      bg="bg"
      borderWidth="1px"
      borderColor="border.subtle"
      shadow="sm"
      p={{ base: 5, md: 6 }}
    >
      <Heading as="h2" fontFamily="inherit" fontSize="xl" mb={3}>
        About this book
      </Heading>
      <Text color="fg.muted" lineHeight="tall" whiteSpace="pre-line">
        {book.description ??
          "A full description for this book is not available yet."}
      </Text>
    </Box>
  </>
);

export default BookSummary;
