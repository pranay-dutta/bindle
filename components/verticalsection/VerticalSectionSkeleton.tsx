"use client";

import { Box, HStack, VStack } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { Skeleton } from "@chakra-ui/react";

const SKELETON_ITEMS = [0, 1, 2, 3, 4];

const VerticalSectionSkeleton = () => {
  return (
    <Swiper
      direction="vertical"
      modules={[FreeMode]}
      freeMode={true}
      slidesPerView="auto"
      style={{ height: "752px" }}
    >
      {SKELETON_ITEMS.map((item) => (
        <SwiperSlide key={item} style={{ maxHeight: "fit-content" }}>
          <Box borderRadius="none" p={2}>
            <HStack gap={4}>
              <Box
                w={{ base: "120px", md: "140px" }}
                position="relative"
                aspectRatio={2 / 3}
                overflow="hidden"
              >
                <Skeleton w="100%" h="100%" />
              </Box>
              <VStack alignItems="flex-start" gap={1}>
                <Skeleton w="60%" h="4" />
                <Skeleton w="40%" h="3" />
                <Skeleton w="24" h="8" />
              </VStack>
            </HStack>
          </Box>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default VerticalSectionSkeleton;
