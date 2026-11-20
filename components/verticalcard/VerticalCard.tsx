import { Book } from "@/interfaces";
import { toNormalCase } from "@/utils";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import BookImage from "../bookimage/BookImage";
import AddToCartButton from "../buttons/AddToCartButton";
import Link from "next/link";
import { bookPath } from "@/constants";

const VerticalCard = ({ book }: { book: Book }) => {
  return (
    <Box
      borderRadius="sm"
      p={2}
      maxW="170px"
      borderWidth="1px"
      borderColor="border.muted"
    >
      <Flex gap={1} direction="column" justifyContent="space-between">
        <BookImage src={book.image} alt={book.title} />
        <Box>
          <Link href={bookPath(book.id)}>
            <Heading
              lineClamp={1}
              cursor="pointer"
              fontFamily="inherit"
              fontSize={{ base: "sm", md: "md" }}
            >
              {toNormalCase(book.title)}
            </Heading>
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
        <Flex
          justifyContent="space-between"
          alignItems="center"
          flexWrap="wrap"
          gap={1}
          mt={2}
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
      </Flex>
    </Box>
  );
};

export default VerticalCard;
