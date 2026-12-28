import Advertisement from "@/components/advertisement/Advertisement"
import HorizontalSection from "@/components/horizontalsection/HorizontalSection"
import VerticalSection from "@/components/verticalsection/VerticalSection"
import { Box, Container, Grid, GridItem, Heading } from "@chakra-ui/react"

// Rendered per request: the page is auth-gated and reads live data from the
// database, so it should not be prerendered during the build.
export const dynamic = "force-dynamic"

/** Home page component that displays various book sections and advertisements. */
const HomePage = () => {
  return (
    <>
      {/* Advertisement section */}
      <Box bg="bg.muted" pt={6} pb={4}>
        <Container maxW="10xl">
          <Advertisement listName="hardcover-fiction" />
        </Container>
      </Box>

      <Box bg="bg.muted">
        <Container maxW="10xl">
          <Box p={4} bg="bg.panel">
            <Heading textAlign="center" my={4}>
              Young Adult Hardcover
            </Heading>
            <HorizontalSection listName="young-adult-hardcover" />
          </Box>
        </Container>
      </Box>

      {/* Grid section */}
      <Box bg="bg.muted" py={10}>
        <Container maxW="10xl" maxHeight="min-content" bg="bg.muted">
          <Grid templateColumns={{ base: "1fr", md: "3fr 1fr" }} alignItems="start" gap={4}>
            <GridItem minW={0} bg="bg.panel">
              <Container maxW="5xl" p={0} bg="bg.muted">
                <Box mb={4} p={4} bg="bg.panel">
                  <Heading textAlign="center" my={4}>
                    Children&apos;s Middle Grade Hardcover
                  </Heading>
                  <HorizontalSection listName="childrens-middle-grade-hardcover" />
                </Box>
                <Box p={4} bg="bg.panel">
                  <Heading textAlign="center" my={4}>
                    Picture Books
                  </Heading>
                  <HorizontalSection listName="picture-books" />
                </Box>
              </Container>
            </GridItem>

            <GridItem minW={{ base: 300 }} bg="bg.panel" p={4}>
              <Heading textAlign="center" my={4}>
                Series Books
              </Heading>
              <VerticalSection listName="series-books" />
            </GridItem>
          </Grid>
        </Container>
      </Box>
    </>
  )
}

export default HomePage
