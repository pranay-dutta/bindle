"use client";

import type { NytBook } from "@/generated/prisma/browser";
import { Box } from "@chakra-ui/react";
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import RectangleCard from "../rectanglecard/RectangleCard";

type Props = {
  books: NytBook[];
};

const AdvertisementSlider = ({ books }: Props) => {
  return (
    <Swiper
      breakpoints={{
        480: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1280: { slidesPerView: 3 },
      }}
      slidesPerView={1}
      spaceBetween={10}
      modules={[Pagination]}
      pagination={{ clickable: true, dynamicBullets: true }}
    >
      {books.map((book) => (
        <SwiperSlide key={book.title}>
          <Box py={10}>
            <RectangleCard book={book} />
          </Box>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default AdvertisementSlider;
