import { Box, Card, Flex } from "@chakra-ui/react";
import LearnMoreButton from "./LearnMoreButton";
import BookImage from "../bookimage/BookImage";
import { toNormalCase } from "@/utils";
import { Book } from "@/interfaces";

const RectangleCard = ({ book }: { book: Book }) => {
  const parsedText = toNormalCase(book.title).replace(/<[^>]*>/g, "");

  return (
    <Card.Root borderRadius="none">
      <Card.Body p={{ base: 4, md: 6 }}>
        <Flex gap={2} alignItems="center" justifyContent="space-between">
          <Flex direction="column" gap={3} flex={1} minW={0}>
            <Box>
              <Card.Title textWrap="balance" lineClamp={2}>
                {parsedText}
              </Card.Title>
              <Card.Description lineClamp={1}>
                {book.author}
              </Card.Description>
              <Box my={4}>
                <LearnMoreButton bookId={book.id} />
              </Box>
            </Box>
          </Flex>
          <BookImage src={book.image} alt={book.title} />
        </Flex>
      </Card.Body>
    </Card.Root>
  );
};

export default RectangleCard;
