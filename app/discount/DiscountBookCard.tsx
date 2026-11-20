import { Book } from "@/interfaces";
import { toNormalCase } from "@/utils";
import { Badge, Box, Flex, Heading, Text } from "@chakra-ui/react";
import Link from "next/link";
import BookImage from "@/components/bookimage/BookImage";
import AddToCartButton from "@/components/buttons/AddToCartButton";
import { bookPath } from "@/constants";

interface DiscountBookCardProps {
  book: Book;
  discountPercentage: number;
}

const DiscountBookCard = ({
  book,
  discountPercentage,
}: DiscountBookCardProps) => {
  const discountedPrice = book.price * (1 - discountPercentage / 100);

  return (
    <Box
      position="relative"
      bg="bg"
      borderWidth="1px"
      borderColor="border.subtle"
      shadow="sm"
      p={{ base: 3, md: 4 }}
      transition="transform 0.2s, box-shadow 0.2s"
      _hover={{ transform: "translateY(-2px)", shadow: "md" }}
    >
      <Badge
        position="absolute"
        top={3}
        right={3}
        colorPalette="orange"
        fontSize="xs"
        px={2}
        py={1}
      >
        {discountPercentage}% off
      </Badge>

      <Flex direction="column" gap={3}>
        <Box alignSelf="center">
          <BookImage src={book.image} alt={toNormalCase(book.title)} />
        </Box>

        <Box>
          <Link href={bookPath(book.id)}>
            <Heading
              as="h2"
              fontFamily="inherit"
              fontSize={{ base: "md", md: "lg" }}
              lineClamp={2}
              _hover={{ color: "orange.600" }}
            >
              {toNormalCase(book.title)}
            </Heading>
          </Link>
          <Text color="fg.muted" fontSize="sm" lineClamp={1} mt={1}>
            {book.author}
          </Text>
        </Box>

        <Flex
          align={{ base: "flex-start", sm: "center" }}
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          gap={2}
        >
          <Flex align="baseline" gap={2}>
            <Text color="orange.600" fontSize="lg" fontWeight="bold">
              ${discountedPrice.toFixed(2)}
            </Text>
            <Text color="fg.muted" fontSize="sm" textDecoration="line-through">
              ${book.price.toFixed(2)}
            </Text>
          </Flex>
          <AddToCartButton book={book} />
        </Flex>
      </Flex>
    </Box>
  );
};

export default DiscountBookCard;
