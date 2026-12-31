"use client"

import type { Book } from "@/interfaces"
import "swiper/css/free-mode"
import "swiper/css/mousewheel"
import "swiper/css/scrollbar"
import { FreeMode, Mousewheel } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import HorizontalCard from "./HorizontalCard"

const VerticalBookSliderClient = ({ books }: { books: Book[] }) => {
  return (
    <Swiper
      direction="vertical"
      modules={[Mousewheel, FreeMode]}
      mousewheel={true}
      freeMode={true}
      slidesPerView="auto"
      style={{ height: "790px" }}
    >
      {books.map((book) => (
        <SwiperSlide key={book.id} style={{ maxHeight: "fit-content" }}>
          <HorizontalCard book={book} />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}

export default VerticalBookSliderClient
