import { RECENT_RELEASE_WINDOW_DAYS, ROUTES } from "@/constants"
import { Box, Button, Container, EmptyState, Flex, Grid, Heading, Text } from "@chakra-ui/react"
import Link from "next/link"
import { LuBookOpen } from "react-icons/lu"
import ReleasesGrid from "./ReleasesGrid"
import { getRecentReleasesPage } from "./releasesActions"

export const dynamic = "force-dynamic"

/** The main page component for displaying recently released books. */
const ReleasesPage = async () => {
  const { books, hasMore } = await getRecentReleasesPage(1)
  const hasBooks = books.length > 0

  return (
    <Box
      bg={{ base: "bg.subtle", _dark: "transparent" }}
      minH="calc(100vh - 8rem)"
      py={{ base: 5, md: 8 }}
    >
      <Container maxW="7xl">
        <Box
          bg="orange.800"
          color="white"
          borderRadius={0}
          px={{ base: 5, md: 8 }}
          py={{ base: 5, md: 6 }}
          mb={{ base: 6, md: 8 }}
          overflow="hidden"
        >
          <Grid
            templateColumns={{
              base: "1fr",
              lg: hasBooks ? "minmax(0, 1fr) auto" : "1fr",
            }}
            alignItems="center"
            gap={{ base: 7, lg: 12 }}
          >
            <Flex direction="column" align="flex-start">
              <Heading
                as="h1"
                fontFamily="inherit"
                fontSize={{ base: "3xl", sm: "4xl", lg: "5xl" }}
                fontWeight="500"
                letterSpacing="-0.04em"
                lineHeight="1"
              >
                New releases
              </Heading>
              <Text
                color="whiteAlpha.800"
                fontSize={{ base: "sm", md: "md" }}
                lineHeight="1.7"
                maxW="52ch"
                mt={3}
              >
                Discover books added or updated in the last {RECENT_RELEASE_WINDOW_DAYS} days, with
                the freshest arrivals first.
              </Text>

              {hasBooks && (
                <Button
                  asChild
                  size="md"
                  borderRadius={0}
                  bg="#FFEDD5"
                  color="#9A3412"
                  px={5}
                  mt={5}
                  fontWeight="bold"
                  transition="background-color 160ms ease, transform 160ms ease"
                  _hover={{ bg: "white", transform: "translateY(-1px)" }}
                  _active={{ transform: "translateY(0)" }}
                  _motionReduce={{
                    transition: "none",
                    _hover: { transform: "none" },
                  }}
                >
                  <a href="#release-shelf">Browse new releases</a>
                </Button>
              )}
            </Flex>

            {hasBooks && (
              <Flex justify={{ base: "flex-start", lg: "flex-end" }}>
                <Box
                  position="relative"
                  w="100%"
                  maxW="14rem"
                  p={5}
                  bg="#FFF7ED"
                  color="#9A3412"
                  borderRadius={0}
                  overflow="hidden"
                  boxShadow="0 20px 40px -26px rgb(0 0 0 / 0.65)"
                  transform={{ base: "none", lg: "rotate(2deg)" }}
                >
                  <Text color="#7C4A32" fontSize="sm" fontWeight="semibold">
                    Recently added
                  </Text>
                  <Flex align="baseline" gap={2} mt={2}>
                    <Text
                      fontSize="4xl"
                      fontWeight="bold"
                      letterSpacing="-0.06em"
                      lineHeight="0.95"
                    >
                      {RECENT_RELEASE_WINDOW_DAYS}
                    </Text>
                    <Text fontSize="xl" fontWeight="semibold">
                      days
                    </Text>
                  </Flex>
                  <Text color="#7C4A32" fontSize="sm" mt={2}>
                    of fresh reads
                  </Text>

                  <Box
                    position="relative"
                    borderTopWidth="1px"
                    borderStyle="dashed"
                    borderColor="blackAlpha.300"
                    mx={-5}
                    my={5}
                    _before={{
                      content: '""',
                      position: "absolute",
                      top: "-8px",
                      left: "-8px",
                      boxSize: "16px",
                      borderRadius: 0,
                      bg: "#9A3412",
                    }}
                    _after={{
                      content: '""',
                      position: "absolute",
                      top: "-8px",
                      right: "-8px",
                      boxSize: "16px",
                      borderRadius: 0,
                      bg: "#9A3412",
                    }}
                  />

                  <Text color="#7C4A32" fontSize="sm" fontWeight="medium">
                    Added and updated books
                  </Text>
                </Box>
              </Flex>
            )}
          </Grid>
        </Box>

        <Flex
          id="release-shelf"
          align={{ base: "flex-start", sm: "center" }}
          justify="space-between"
          direction={{ base: "column", sm: "row" }}
          gap={3}
          pb={4}
          mb={{ base: 5, md: 6 }}
          borderBottomWidth="1px"
          borderColor="border.subtle"
          scrollMarginTop="6rem"
        >
          <Heading as="h2" fontFamily="inherit" fontSize="2xl" letterSpacing="-0.035em">
            Release shelf
          </Heading>
          <Text color="fg.muted" fontSize="sm">
            Most recently updated first
          </Text>
        </Flex>

        {!hasBooks ? (
          <EmptyState.Root
            minH="20rem"
            bg="bg.panel"
            borderWidth="1px"
            borderColor="border.subtle"
            borderRadius={0}
            px={6}
            py={12}
          >
            <EmptyState.Content>
              <EmptyState.Indicator color="orange.fg">
                <LuBookOpen />
              </EmptyState.Indicator>
              <EmptyState.Title fontSize="2xl" letterSpacing="-0.025em">
                No new releases yet
              </EmptyState.Title>
              <EmptyState.Description maxW="md">
                Check back soon for recently added and updated books, or find something discounted.
              </EmptyState.Description>
              <Button asChild colorPalette="orange" borderRadius={0} mt={3}>
                <Link href={ROUTES.discount}>Browse books on sale</Link>
              </Button>
            </EmptyState.Content>
          </EmptyState.Root>
        ) : (
          <ReleasesGrid initialBooks={books} initialHasMore={hasMore} />
        )}
      </Container>
    </Box>
  )
}

export default ReleasesPage
