"use client";
import type { Book } from "@/interfaces";
import { Swiper, SwiperSlide } from "swiper/react";
import VerticalCard from "../verticalcard/VerticalCard";

const HorizontalBookSliderClient = ({ books }: { books: Book[] }) => {
  return (
    <Swiper slidesPerView="auto">
      {books.map((book) => (
        <SwiperSlide key={book.id} style={{ width: "190px" }}>
          <VerticalCard book={book} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HorizontalBookSliderClient;
