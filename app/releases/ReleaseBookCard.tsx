import BookImage from "@/components/bookimage/BookImage";
import AddToCartButton from "@/components/buttons/AddToCartButton";
import BookPrice from "@/components/bookprice/BookPrice";
import { Book } from "@/interfaces";
import { toNormalCase } from "@/utils";
import { Badge, Box, Flex, Heading, Text } from "@chakra-ui/react";
import Link from "next/link";
import { DATE_LOCALE, bookPath } from "@/constants";

type ReleaseBook = Book & {
  createdAt: Date | string | null;
  updatedAt: Date | string | null;
};

const ReleaseBookCard = ({ book }: { book: ReleaseBook }) => {
  const releaseDate = [book.updatedAt, book.createdAt]
    .filter((date): date is Date | string => date !== null)
    .map((date) => new Date(date))
    .sort((a, b) => b.getTime() - a.getTime())[0];

  return (
    <Box
      position="relative"
      minW={0}
      w="100%"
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
        New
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
          {releaseDate && (
            <Text color="fg.muted" fontSize="xs" mt={2}>
              Added {releaseDate.toLocaleDateString(DATE_LOCALE)}
            </Text>
          )}
        </Box>

        <Flex
          align={{ base: "flex-start", sm: "center" }}
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          gap={2}
        >
          <BookPrice
            price={book.price}
            discount={book.discount}
            fontSize="lg"
          />
          <AddToCartButton book={book} />
        </Flex>
      </Flex>
    </Box>
  );
};

export default ReleaseBookCard;
