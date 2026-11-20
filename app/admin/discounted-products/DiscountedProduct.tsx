"use client";

import { Book } from "@/interfaces";
import { toNormalCase } from "@/utils";
import { HStack, Stack, DataList, Button, Box } from "@chakra-ui/react";
import axios from "axios";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { API_ROUTES } from "@/constants";

interface Props {
  book: Book;
  discountPercentage: number;
}

const DiscountedProduct = ({ book, discountPercentage }: Props) => {
  const router = useRouter();
  const discountedPrice = book.price * (1 - discountPercentage / 100);
  const stats = [
    { label: "Title", value: toNormalCase(book.title) },
    { label: "Price", value: book.price.toFixed(2) },
    { label: "Discount", value: `${discountPercentage.toFixed(2)} %` },
    { label: "Discounted Price", value: discountedPrice.toFixed(2) },
  ];

  // removes the discounted product from discount table
  const handleRevokeItem = async () => {
    try {
      await axios.post(API_ROUTES.admin.discountedProducts, {
        bookId: book.id,
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to revoke item", error);
    }
  };

  return (
    <HStack gap={4}>
      <Box position="relative" width={100} height={150}>
        <Image src={book.image} alt={book.title} fill sizes="33vw" />
      </Box>
      <Stack>
        <DataList.Root
          orientation="horizontal"
          variant="bold"
          size={{ base: "sm" }}
          alignSelf="flex-start"
          gap={1}
        >
          {stats.map((item) => (
            <DataList.Item key={item.label}>
              <DataList.ItemLabel>{item.label}</DataList.ItemLabel>
              <DataList.ItemValue>{item.value}</DataList.ItemValue>
            </DataList.Item>
          ))}
        </DataList.Root>
        <Button
          width="fit-content"
          size="sm"
          variant="subtle"
          colorPalette="red"
          borderRadius="none"
          onClick={handleRevokeItem}
        >
          Revoke Item
        </Button>
      </Stack>
    </HStack>
  );
};

export default DiscountedProduct;
