"use client";
import { Book } from "@/interfaces";
import { toNormalCase } from "@/utils";
import {
  Box,
  Button,
  HStack,
  SimpleGrid,
  Stack,
  Text,
  FloatingPanel,
  Span,
  Input,
} from "@chakra-ui/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { IoIosCheckmarkCircle } from "react-icons/io";

const NonDiscountedProductsGrid = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchNonDiscountedProducts = async () => {
      try {
        const response = await fetch("/api/admin/nondiscounted-products");
        const data = await response.json();
        setBooks(data.books);
      } catch (error) {
        console.error("Failed to fetch non-discounted products", error);
      }
    };
    fetchNonDiscountedProducts();
  }, []);

  const handleClick = (bookId: string) => {
    setSelectedBooks((prev) => {
      const next = new Set(prev);
      if (next.has(bookId)) {
        next.delete(bookId);
      } else {
        next.add(bookId);
      }
      return next;
    });
  };

  return (
    <Box position="relative">
      <SimpleGrid columns={{ base: 2, md: 4 }} gap={4} pr={4}>
        {books.map((book) => (
          <Stack
            key={book.id}
            gap={2}
            borderRadius="md"
            onClick={() => handleClick(book.id)}
            position="relative"
            cursor="pointer"
            p={2}
          >
            <Box position="relative" aspectRatio={2 / 3}>
              <Image src={book.image} alt={book.title} fill sizes="33vw" />
              {selectedBooks.has(book.id) && (
                <IoIosCheckmarkCircle
                  style={{
                    position: "absolute",
                    right: -6,
                    top: -6,
                    color: "red",
                    fontSize: "1.5rem",
                  }}
                />
              )}
            </Box>
            <Text fontSize="sm">{toNormalCase(book.title)}</Text>
            <Text fontSize="sm" fontWeight="semibold" color="orangered">
              Price: {book.price.toFixed(2)}$
            </Text>
          </Stack>
        ))}
      </SimpleGrid>
      <HStack
        p={3}
        bottom={0}
        width="100%"
        position="sticky"
        justifyContent="space-around"
        bgGradient="to-r"
        gradientFrom="red.700/90"
        gradientTo="red.50/50"
        rounded="md"
      >
        <Box color="whiteAlpha.900" fontSize="md">
          {selectedBooks.size} selected
        </Box>
        <Button colorPalette="red" variant="solid">
          Add to Discount
        </Button>
        <ChakraFloatingPanel bookIds={Array.from(selectedBooks)} />
      </HStack>
    </Box>
  );
};

export default NonDiscountedProductsGrid;

import { IconButton, Portal } from "@chakra-ui/react";
import { LuGripHorizontal, LuMaximize2, LuX } from "react-icons/lu";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useRouter } from "next/navigation";

type FormData = {
  discountPercentage: number;
  bookIds: string[];
};

const ChakraFloatingPanel = ({ bookIds }: { bookIds: string[] }) => {
  const { register, handleSubmit } = useForm<FormData>();
  const router = useRouter();
  const productCount = bookIds.length;

  const onSubmit = async (data: FormData) => {
    if (productCount === 0) {
      alert("Please select at least one product to apply the discount.");
      return;
    }
    if (
      !data.discountPercentage ||
      data.discountPercentage < 1 ||
      data.discountPercentage > 100
    ) {
      alert("Please enter a valid discount percentage between 1 and 100.");
      return;
    }

    //submit the discount
    try {
      await axios.post("/api/admin/nondiscounted-products", {
        bookIds,
        discountPercentage: data.discountPercentage,
      });
      router.refresh();
    } catch (error) {
      console.error("Failed to apply discount", error);
    }
  };

  return (
    <FloatingPanel.Root open>
      <Portal>
        <FloatingPanel.Positioner>
          <FloatingPanel.Content>
            <FloatingPanel.Header>
              <FloatingPanel.DragTrigger>
                <LuGripHorizontal />
                <FloatingPanel.Title>Finalize Discount</FloatingPanel.Title>
              </FloatingPanel.DragTrigger>
              <FloatingPanel.Control>
                <FloatingPanel.StageTrigger stage="default" asChild>
                  <IconButton variant="ghost" size="2xs">
                    <LuMaximize2 />
                  </IconButton>
                </FloatingPanel.StageTrigger>
                <FloatingPanel.CloseTrigger asChild>
                  <IconButton variant="ghost" size="2xs">
                    <LuX />
                  </IconButton>
                </FloatingPanel.CloseTrigger>
              </FloatingPanel.Control>
            </FloatingPanel.Header>
            <FloatingPanel.Body>
              <Stack height="100%" justifyContent="space-between">
                <Text fontSize="sm" color="gray.500" textAlign="center">
                  <Span fontWeight="semibold">{productCount}</Span> product
                  {productCount !== 1 ? "s" : ""} selected
                </Text>
                <form onSubmit={handleSubmit(onSubmit)}>
                  <Input
                    {...register("discountPercentage")}
                    placeholder="Enter discount percentage... (1 to 100)"
                    mb={2}
                  />
                  <Button
                    colorPalette="orange"
                    variant="surface"
                    type="submit"
                    width="full"
                  >
                    Submit
                  </Button>
                </form>
              </Stack>
            </FloatingPanel.Body>
            <FloatingPanel.ResizeTriggers />
          </FloatingPanel.Content>
        </FloatingPanel.Positioner>
      </Portal>
    </FloatingPanel.Root>
  );
};
