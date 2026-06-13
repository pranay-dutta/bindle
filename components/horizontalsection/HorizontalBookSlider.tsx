"use client";
import type { Book } from "@/interfaces";
import { Swiper, SwiperSlide } from "swiper/react";
import VerticalCard from "../verticalcard/VerticalCard";

const HorizontalBookSliderClient = ({ books }: { books: Book[] }) => {
  return (
    <Swiper slidesPerView="auto" spaceBetween={10}>
      {books.map((book) => (
        <SwiperSlide key={book.id} style={{ width: "180px" }}>
          <VerticalCard book={book} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HorizontalBookSliderClient;
