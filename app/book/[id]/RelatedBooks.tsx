import { Box, Heading, Text } from "@chakra-ui/react";
import HorizontalBookSlider from "@/components/horizontalsection/HorizontalBookSlider";
import type { Book } from "@/interfaces";

interface Props {
  title: string;
  books: Book[];
}

const RelatedBooks = ({ title, books }: Props) => {
  if (books.length === 0) return null;

  return (
    <Box mt={{ base: 10, md: 14 }}>
      <Box mb={4}>
        <Heading
          as="h2"
          fontFamily="inherit"
          fontSize={{ base: "2xl", md: "3xl" }}
        >
          {title}
        </Heading>
        <Text color="fg.muted" mt={1}>
          Handpicked recommendations based on this book.
        </Text>
      </Box>
      <HorizontalBookSlider books={books} />
    </Box>
  );
};

export default RelatedBooks;
