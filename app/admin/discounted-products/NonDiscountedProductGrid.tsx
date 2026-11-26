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
import { API_ROUTES } from "@/constants";
import BookPrice from "@/components/bookprice/BookPrice";

const NonDiscountedProductsGrid = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBooks, setSelectedBooks] = useState<Set<string>>(new Set());
  const [openPanel, setOpenPanel] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const fetchNonDiscountedProducts = async () => {
      try {
        const response = await fetch(API_ROUTES.admin.nonDiscountedProducts);
        const data = await response.json();
        setBooks(data.books);
      } catch (error) {
        console.error("Failed to fetch non-discounted products", error);
      }
    };
    fetchNonDiscountedProducts();
  }, [isSubmitted]);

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
            <BookPrice
              price={book.price}
              discount={book.discount}
              fontSize="sm"
            />
          </Stack>
        ))}
      </SimpleGrid>

      {/* Only show add discount when at least one book is selected */}
      {selectedBooks.size > 0 && (
        <HStack
          p={3}
          bottom={2}
          width="100%"
          position="sticky"
          justifyContent="space-around"
          bgGradient="to-r"
          gradientFrom="red.emphasized/90"
          gradientTo="red.subtle/50"
          rounded="md"
        >
          <Box color="whiteAlpha.900" fontSize="md">
            {selectedBooks.size} selected
          </Box>
          <Button
            colorPalette="red"
            variant="solid"
            onClick={() => setOpenPanel(!openPanel)}
          >
            Add to Discount
          </Button>
          <ChakraFloatingPanel
            bookIds={Array.from(selectedBooks)}
            openPanel={openPanel}
            setOpenPanel={setOpenPanel}
            setSubmitted={setIsSubmitted}
            setSelectedBooks={setSelectedBooks}
          />
        </HStack>
      )}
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

interface Props {
  bookIds: string[];
  openPanel: boolean;
  setOpenPanel: (isOpen: boolean) => void;
  setSubmitted: (isSubmitted: boolean) => void;
  setSelectedBooks: (selectedBooks: Set<string>) => void;
}
const ChakraFloatingPanel = ({
  bookIds,
  openPanel,
  setOpenPanel,
  setSubmitted,
  setSelectedBooks,
}: Props) => {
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
      await axios.post(API_ROUTES.admin.nonDiscountedProducts, {
        bookIds,
        discountPercentage: data.discountPercentage,
      });
      setSubmitted(true);
      setOpenPanel(false);
      setSelectedBooks(new Set());
      router.refresh();
    } catch (error) {
      console.error("Failed to apply discount", error);
    }
  };

  const handlePanelChange = () => {
    if (openPanel) {
      setOpenPanel(false);
    }
  };

  return (
    <FloatingPanel.Root open={openPanel} onOpenChange={handlePanelChange}>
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
                <Text fontSize="sm" color="fg.muted" textAlign="center">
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
