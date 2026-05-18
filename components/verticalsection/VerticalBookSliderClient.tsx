"use client";

import type { NytBook } from "@/generated/prisma/client";
import { Box, HStack, VStack } from "@chakra-ui/react";
import "swiper/css/free-mode";
import "swiper/css/mousewheel";
import "swiper/css/scrollbar";
import { FreeMode, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import BookImage from "../bookimage/BookImage";
import AddToCartButton from "../verticalcard/AddToCartButton";
import { toNormalCase } from "@/utils";

const VerticalBookSliderClient = ({ books }: { books: NytBook[] }) => {
  return (
    <Swiper
      direction="vertical"
      modules={[Mousewheel, FreeMode]}
      mousewheel={true}
      freeMode={true}
      slidesPerView="auto"
      style={{ height: "772px" }}
      spaceBetween={10}
    >
      {books.map((book) => (
        <SwiperSlide
          key={book.primary_isbn13}
          style={{ maxHeight: "fit-content" }}
        >
          <HorizontalCard book={book} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default VerticalBookSliderClient;
const HorizontalCard = ({ book }: { book: NytBook }) => {
  return (
    <Box borderRadius="none" p={2} shadow="inset">
      <HStack gap={4}>
        <Box>
          <BookImage src={book.book_image} alt={book.title} />
        </Box>
        <VStack alignItems="flex-start" gap={1}>
          <Box fontWeight={600} lineClamp={1}>
            {toNormalCase(book.title)}
          </Box>
          <Box fontSize="sm" color="gray.500">
            {book.author}
          </Box>
          <AddToCartButton book={book} />
        </VStack>
      </HStack>
    </Box>
  );
};
