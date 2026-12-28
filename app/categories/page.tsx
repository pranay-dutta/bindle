import { prisma } from "@/lib/prisma"
import { Box, Container, Heading, Text } from "@chakra-ui/react"
import { CategoryPills } from "./CategoryPills"
import { Suspense } from "react"

// Rendered per request so the build does not query the database.
export const dynamic = "force-dynamic"

/** Category page that shows books based on certain selected category */
const Categories = async () => {
  //category having more books will be shown first
  const categories = await prisma.nytBookList.findMany({
    orderBy: { nyt_books: { _count: "desc" } },
  })

  return (
    <Box bg="bg.subtle" minH="calc(100vh - 8rem)" py={{ base: 8, md: 12 }}>
      <Container maxW="7xl">
        <Box mb={{ base: 8, md: 10 }} textAlign="center">
          <Text
            color="orange.fg"
            fontSize="sm"
            fontWeight="bold"
            letterSpacing="0.14em"
            textTransform="uppercase"
          >
            Explore collections
          </Text>
          <Heading as="h1" fontSize={{ base: "3xl", md: "5xl" }} mt={2}>
            Browse by category
          </Heading>
          <Text color="fg.muted" maxW="2xl" mx="auto" mt={3}>
            Discover your next favorite read by exploring books from every category.
          </Text>
        </Box>
        <Suspense fallback={<Text>Loading categories...</Text>}>
          <CategoryPills
            categories={categories.map((category) => ({
              name: category.list_name,
              encodedName: category.list_name_encoded,
            }))}
          />
        </Suspense>
      </Container>
    </Box>
  )
}

export default Categories
