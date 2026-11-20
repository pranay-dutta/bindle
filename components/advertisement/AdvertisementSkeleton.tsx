import { Box, Card, Flex, Skeleton } from "@chakra-ui/react";
import AdvertisementHeading from "./AdvertisementHeading";
import AdvertisementTrack, { AdvertisementSlide } from "./AdvertisementTrack";

const SKELETON_ITEMS = [0, 1, 2];

const AdvertisementSkeleton = () => {
  return (
    <Box>
      <AdvertisementHeading />
      <AdvertisementTrack label="Advertisement books loading">
      {SKELETON_ITEMS.map((item) => (
        <AdvertisementSlide key={item}>
          <Card.Root borderRadius="none" aria-hidden>
            <Card.Body p={{ base: 4, md: 6 }}>
              <Flex gap={2} alignItems="center" justifyContent="space-between">
                <Flex direction="column" gap={3} flex={1} minW={0}>
                  <Flex direction="column" gap={2}>
                    <Skeleton h="4" w="95%" />
                    <Skeleton h="4" w="70%" />
                    <Skeleton h="3" w="45%" mt={1} />
                    <Skeleton h="8" w="28" mt={4} />
                  </Flex>
                </Flex>
                <Skeleton
                  w={{ base: "120px", md: "140px" }}
                  aspectRatio={2 / 3}
                />
              </Flex>
            </Card.Body>
          </Card.Root>
        </AdvertisementSlide>
      ))}
      </AdvertisementTrack>
    </Box>
  );
};

export default AdvertisementSkeleton;
