import AddToCartButton from "@/components/buttons/AddToCartButton";
import { prisma } from "@/lib/prisma";
import { toNormalCase } from "@/utils";
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  HStack,
  Stack,
  Text,
  RatingGroup,
} from "@chakra-ui/react";
import Image from "next/image";

interface Props {
  params: Promise<{ id: string }>;
}

const BookDetailsPage = async ({ params }: Props) => {
  const { id } = await params;
  const book = await prisma.book.findUnique({ where: { id } });
  if (!book) return <Box>Book not found</Box>;

  return (
    <Container maxWidth="10xl" p={8}>
      <Flex
        gap={4}
        flexDirection={{ base: "column", md: "row" }}
        alignItems="start"
      >
        <Image src={book.image} alt={book.title} width={200} height={300} />
        <Flex
          flexDirection="column"
          height="stretch"
          justifyContent="space-between"
        >
          <Stack gap={2}>
            <Heading fontFamily="inherit" fontSize="2xl">
              {toNormalCase(book.title)}
            </Heading>
            <Text fontSize="small" color="gray.500">
              {book.author}
            </Text>

            <Box mt={4}>
              <RatingGroup.Root
                colorPalette="orange"
                count={5}
                defaultValue={3.3}
                size="sm"
              >
                <RatingGroup.HiddenInput />
                <RatingGroup.Control />
              </RatingGroup.Root>
              <Text textWrap="balance" maxW="72ch">
                {book.description}
              </Text>
            </Box>
          </Stack>
          <HStack gap={4} mt={4}>
            <Button
              colorPalette="grey"
              borderRadius="none"
              size="md"
              variant="outline"
            >
              Paperback ${book.price}
            </Button>
            <AddToCartButton book={book} size="md" />
          </HStack>
        </Flex>
      </Flex>
    </Container>
  );
};

export default BookDetailsPage;
