"use client";
import { Skeleton } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";

const SKELETON_ITEMS = Array.from({ length: 10 }, (_, index) => index);

const HorizontalSectionSkeleton = () => {
  return (
    <Swiper slidesPerView="auto">
      {SKELETON_ITEMS.map((i) => (
        <SwiperSlide key={i} style={{ width: "190px" }}>
          <Skeleton h="280px" w="170px" />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default HorizontalSectionSkeleton;
