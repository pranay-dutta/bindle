import AdvertisementSkeleton from "@/components/advertisement/AdvertisementSkeleton";
import HorizontalSectionSkeleton from "@/components/horizontalsection/HorizontalSectionSkeleton";
import VerticalSectionSkeleton from "@/components/verticalsection/VerticalSectionSkeleton";
import { Box, Container, Grid, GridItem, Heading } from "@chakra-ui/react";

const Loading = () => {
  return (
    <>
      <Box bg="bg.muted" pt={6} pb={4}>
        <Container maxW="10xl">
          <AdvertisementSkeleton />
        </Container>
      </Box>

      <Box bg="bg.muted">
        <Container maxW="10xl">
          <Box p={4} bg="bg.panel">
            <Heading fontFamily="inherit" textAlign="center" my={4}>
              Young Adult Hardcover
            </Heading>
            <HorizontalSectionSkeleton />
          </Box>
        </Container>
      </Box>

      <Box bg="bg.muted" py={10}>
        <Container maxW="10xl" maxHeight="min-content" bg="bg.muted">
          <Grid
            templateColumns={{ base: "1fr", md: "3fr 1fr" }}
            alignItems="start"
            gap={4}
          >
            <GridItem minW={0} bg="bg.panel">
              <Container maxW="5xl" p={0} bg="bg.muted">
                <Box mb={4} p={4} bg="bg.panel">
                  <Heading fontFamily="inherit" textAlign="center" my={4}>
                    Children&apos;s Middle Grade Hardcover
                  </Heading>
                  <HorizontalSectionSkeleton />
                </Box>
                <Box p={4} bg="bg.panel">
                  <Heading fontFamily="inherit" textAlign="center" my={4}>
                    Picture Books
                  </Heading>
                  <HorizontalSectionSkeleton />
                </Box>
              </Container>
            </GridItem>

            <GridItem minW={{ base: 300 }} bg="bg.panel" p={4}>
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
