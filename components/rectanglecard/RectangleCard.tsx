import { NytBook } from "@/generated/prisma/browser";
import { Box, Card, Flex } from "@chakra-ui/react";
import LearnMoreButton from "./LearnMoreButton";
import BookImage from "../bookimage/BookImage";
import { toNormalCase } from "@/utils";

const RectangleCard = ({ book }: { book: NytBook }) => {
  const parsedText = toNormalCase(book.title).replace(/<[^>]*>/g, "");

  return (
    <Card.Root borderRadius="none" overflow="hidden" h="100%">
      <Card.Body p={{ base: 4, md: 6 }}>
        <Flex gap={4} alignItems="center" justifyContent="space-between">
          <Flex direction="column" gap={3} flex={1} minW={0}>
            <Box>
              <Card.Title textWrap="balance">{parsedText}</Card.Title>
              <Card.Description>{book.author}</Card.Description>
              <Box my={4}>
                <LearnMoreButton name={book.title} />
              </Box>
            </Box>
          </Flex>
          <BookImage src={book.book_image} alt={book.title} />
        </Flex>
      </Card.Body>
    </Card.Root>
  );
};

export default RectangleCard;
