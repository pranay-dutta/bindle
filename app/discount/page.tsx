import { ROUTES } from "@/constants"
import { getSession } from "@/lib/betterauth/server"
import {
  Box,
  Button,
  Container,
  EmptyState,
  Flex,
  Grid,
  Heading,
  SimpleGrid,
  Text,
} from "@chakra-ui/react"
import Link from "next/link"
import { redirect } from "next/navigation"
import { LuArrowDownWideNarrow, LuArrowUpNarrowWide, LuBookOpen } from "react-icons/lu"
import SaleBookCard from "./SaleBookCard"
import { DiscountPageParams, getDiscountedBooks, getHighestDiscount } from "./discountActions"

/** The main page component for displaying discounted books. */
const DiscountPage = async ({ searchParams }: DiscountPageParams) => {
  const session = await getSession()
  if (!session) redirect(ROUTES.login)

  const { sort } = await searchParams
  const sortDirection = sort === "asc" ? "asc" : "desc"

  const discountedBooks = await getDiscountedBooks(sortDirection)
  const discountHighlight = await getHighestDiscount(discountedBooks)
  const hasBooks = discountedBooks.length > 0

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
                Books on sale
              </Heading>
              <Text
                color="whiteAlpha.800"
                fontSize={{ base: "sm", md: "md" }}
                lineHeight="1.7"
                maxW="52ch"
                mt={3}
              >
                Fresh markdowns on great reads, with the biggest savings first. Discounts are
                applied automatically.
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
                  <a href="#sale-shelf">Browse the sale</a>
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
                    Save up to
                  </Text>
                  <Flex align="baseline" gap={2} mt={2}>
                    <Text
                      fontSize="4xl"
                      fontWeight="bold"
                      letterSpacing="-0.06em"
                      lineHeight="0.95"
                    >
                      {discountHighlight}%
                    </Text>
                    <Text fontSize="xl" fontWeight="semibold">
                      off
                    </Text>
                  </Flex>
                  <Text color="#7C4A32" fontSize="sm" mt={2}>
                    on selected books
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
                    On the sale shelf
                  </Text>
                </Box>
              </Flex>
            )}
          </Grid>
        </Box>

        <Flex
          id="sale-shelf"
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
            Sale shelf
          </Heading>

          {hasBooks && (
            <Flex
              gap={1}
              p={1}
              bg={{ base: "blackAlpha.50", _dark: "whiteAlpha.100" }}
              borderRadius={0}
              aria-label="Sort books by discount"
            >
              <Button
                asChild
                size="xs"
                variant={sortDirection === "desc" ? "solid" : "ghost"}
                colorPalette="orange"
                borderRadius={0}
                px={3}
                fontWeight="semibold"
                aria-pressed={sortDirection === "desc"}
              >
                <Link href={ROUTES.discount} scroll={false}>
                  <LuArrowDownWideNarrow aria-hidden="true" />
                  Biggest first
                </Link>
              </Button>
              <Button
                asChild
                size="xs"
                variant={sortDirection === "asc" ? "solid" : "ghost"}
                colorPalette="orange"
                borderRadius={0}
                px={3}
                fontWeight="semibold"
                aria-pressed={sortDirection === "asc"}
              >
                <Link href={`${ROUTES.discount}?sort=asc`} scroll={false}>
                  <LuArrowUpNarrowWide aria-hidden="true" />
                  Smallest first
                </Link>
              </Button>
            </Flex>
          )}
        </Flex>

        {/* No books on sale */}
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
                No books on sale right now
              </EmptyState.Title>
              <EmptyState.Description maxW="md">
                Check back soon for fresh discounts, or browse the latest additions to the
                collection.
              </EmptyState.Description>
              <Button asChild colorPalette="orange" borderRadius={0} mt={3}>
                <Link href={ROUTES.releases}>Browse new releases</Link>
              </Button>
            </EmptyState.Content>
          </EmptyState.Root>
        ) : (
          <SimpleGrid
            columns={{ base: 1, sm: 2, md: 3, lg: 4 }}
            gap={{ base: 5, md: 6 }}
            aria-label="Discounted books"
          >
            {discountedBooks.map((book) => (
              <SaleBookCard key={book.id} book={book} discountPercentage={book.discount} />
            ))}
          </SimpleGrid>
        )}
      </Container>
    </Box>
  )
}

export default DiscountPage
