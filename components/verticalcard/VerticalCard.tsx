import { NytBook } from "@/generated/prisma/browser";
import { toNormalCase } from "@/utils";
import { Box, Flex, Text } from "@chakra-ui/react";
import BookImage from "../bookimage/BookImage";
import AddToCartButton from "./AddToCartButton";
import Link from "next/link";

const VerticalCard = ({ book }: { book: NytBook }) => {
  return (
    <Box borderRadius="none" width="180px" shadow="inset" p={2}>
      <Flex
        gap={1}
        direction="column"
        alignItems="flex-start"
        justifyContent="space-between"
        padding={2}
      >
        <BookImage src={book.book_image} alt={book.title} />
        <Box>
          <Link href={`/book/${book.title}`}>
            <Text
              cursor="pointer"
              lineClamp={1}
              fontWeight={600}
              fontSize={{ base: "sm", md: "md" }}
              as="h3"
            >
              {toNormalCase(book.title)}
            </Text>
          </Link>
          <Text
            lineClamp={1}
            fontSize={{ base: "xs", md: "sm" }}
            fontWeight={400}
            color="gray.500"
          >
            {book.author}
          </Text>
        </Box>
      </Flex>
      <Flex
        justifyContent="space-between"
        alignItems="center"
        mt={2}
        px={2}
        flexWrap="wrap"
        gap={1}
      >
        <AddToCartButton book={book} />
        <Text
          fontSize={{ base: "sm", md: "md" }}
          color="orangered"
          fontWeight={600}
        >
          $ {book.price}
        </Text>
      </Flex>
    </Box>
  );
};

export default VerticalCard;
