import { prisma } from "@/lib/prisma";
import { Box, Container, Heading } from "@chakra-ui/react";
import { CategoryPills } from "./CategoryPill";

const Categories = async () => {
  const categories = await prisma.nytBookList.findMany();

  return (
    <Box bg="bg.subtle" minH="calc(100vh - 8rem)" py={{ base: 8, md: 12 }}>
      <Container maxW="7xl">
        <Box mb={{ base: 8, md: 10 }} textAlign="center">
          <Heading
            as="h1"
            fontFamily="inherit"
            fontSize={{ base: "3xl", md: "5xl" }}
          >
            Search books by category
          </Heading>
        </Box>
        <CategoryPills
          categories={categories.map((category) => ({
            name: category.list_name,
            encodedName: category.list_name_encoded,
          }))}
        />
      </Container>
    </Box>
  );
};

export default Categories;
