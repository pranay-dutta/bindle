import { Book, OrderItem } from "@/generated/prisma/browser";
import { toNormalCase } from "@/utils";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import Image from "next/image";

const OrderCard = ({ item }: { item: { book: Book } & OrderItem }) => {
  return (
    <Flex
      alignItems="center"
      p="1"
      gap="2"
      bg="gray.50"
      outline="1px solid"
      outlineColor="gray.200"
      borderRadius="4px"
    >
      <Box
        w="50px"
        position="relative"
        aspectRatio={2 / 3}
        overflow="hidden"
        borderRadius="4px"
      >
        <Image
          src={item.book.image}
          alt={item.book.title}
          sizes="50px"
          loading="lazy"
          fill
        />
      </Box>
      <Box>
        <Heading fontFamily="inherit" fontSize="sm" lineClamp={1}>
          {toNormalCase(item.book.title)}
        </Heading>
        <Text fontSize="xs">Quantity: {item.quantity}</Text>
        <Text fontSize="xs">Price: ${item.price.toFixed(2)}</Text>
      </Box>
    </Flex>
  );
};

export default OrderCard;
