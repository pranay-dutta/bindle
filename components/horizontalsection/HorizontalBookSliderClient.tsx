import type { NytBook } from "@/generated/prisma/client";
import { Swiper, SwiperSlide } from "swiper/react";
import VerticalCard from "../verticalcard/VerticalCard";

const HorizontalBookSliderClient = ({ books }: { books: NytBook[] }) => {
  return (
    <Swiper spaceBetween={10} slidesPerView="auto">
      {books.map((book) => (
        <SwiperSlide key={book.primary_isbn13} style={{ width: "180px" }}>
          <VerticalCard book={book} />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HorizontalBookSliderClient;
