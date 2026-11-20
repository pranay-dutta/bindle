import AdvertisementSkeleton from "@/components/advertisement/AdvertisementSkeleton";
import HorizontalSectionSkeleton from "@/components/horizontalsection/HorizontalSectionSkeleton";
import VerticalSectionSkeleton from "@/components/verticalsection/VerticalSectionSkeleton";
import { Box, Container, Grid, GridItem, Heading } from "@chakra-ui/react";

const Loading = () => {
  return (
    <>
      <Box bg="gray.100" pt={6} pb={4}>
        <Container maxW="10xl">
          <AdvertisementSkeleton />
        </Container>
      </Box>

      <Box bg="gray.100">
        <Container maxW="10xl">
          <Box p={4} bg="white">
            <Heading fontFamily="inherit" textAlign="center" my={4}>
              Young Adult Hardcover
            </Heading>
            <HorizontalSectionSkeleton />
          </Box>
        </Container>
      </Box>

      <Box bg="gray.100" py={10}>
        <Container maxW="10xl" maxHeight="min-content" bg="gray.100">
          <Grid
            templateColumns={{ base: "1fr", md: "3fr 1fr" }}
            alignItems="start"
            gap={4}
          >
            <GridItem minW={0} bg="white">
              <Container maxW="5xl" p={0} bg="gray.100">
                <Box mb={4} p={4} bg="white">
                  <Heading fontFamily="inherit" textAlign="center" my={4}>
                    Children&apos;s Middle Grade Hardcover
                  </Heading>
                  <HorizontalSectionSkeleton />
                </Box>
                <Box p={4} bg="white">
                  <Heading fontFamily="inherit" textAlign="center" my={4}>
                    Picture Books
                  </Heading>
                  <HorizontalSectionSkeleton />
                </Box>
              </Container>
            </GridItem>

            <GridItem minW={{ base: 300 }} bg="white" p={4}>
              <Heading fontFamily="inherit" textAlign="center" my={4}>
                Series Books
              </Heading>
              <VerticalSectionSkeleton />
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default Loading;
