import AdvertisementSkeleton from "@/components/advertisement/AdvertisementSkeleton";
import { Box, Container } from "@chakra-ui/react";

const Loading = () => {
  return (
    <Box bg="gray.100" pt={6} pb={4}>
      <Container maxW="10xl">
        <AdvertisementSkeleton />
      </Container>
    </Box>
  );
};

export default Loading;
