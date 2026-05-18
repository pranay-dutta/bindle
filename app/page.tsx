import {
  Box,
  Container,
  Grid,
  GridItem,
  Group,
  Heading,
} from "@chakra-ui/react";
import Advertisement from "@/components/advertisement/Advertisement";
import NavOptions from "@/components/navbar/NabarOptions";
import Navbar from "@/components/navbar/Navbar";
import HorizontalSection from "@/components/horizontalsection/HorizontalSection";
import VerticalSection from "@/components/verticalsection/VerticalSection";

const HomePage = async () => {
  return (
    <>
      <Navbar />
      <NavOptions />
      <Box bg="gray.100" pb={4}>
        <Container maxW="10xl">
          <Advertisement listName="hardcover-fiction" />
        </Container>
      </Box>

      <Box bg="gray.100">
        <Container maxW="10xl">
          <Box p={4} bg="white">
            <Heading fontFamily="inherit" textAlign="center" my={4}>
              Young Adult Hardcover
            </Heading>
            <HorizontalSection listName="young-adult-hardcover" />
          </Box>
        </Container>
      </Box>

      {/* Grid section */}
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
                  <HorizontalSection listName="childrens-middle-grade-hardcover" />
                </Box>
                <Box p={4} bg="white">
                  <Heading fontFamily="inherit" textAlign="center" my={4}>
                    Young Adult Hardcover
                  </Heading>
                  <HorizontalSection listName="picture-books" />
                </Box>
              </Container>
            </GridItem>

            <GridItem minW={{ base: 300 }} bg="white" p={4}>
              <Heading fontFamily="inherit" textAlign="center" my={4}>
                Series Books
              </Heading>
              <VerticalSection listName="series-books" />
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default HomePage;
