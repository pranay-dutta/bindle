import { prisma } from "@/lib/prisma";
import { Container, Heading } from "@chakra-ui/react";
import { CategoryPills } from "./CategoryPill";

const Categories = async () => {
  const categories = await prisma.nytBookList.findMany();

  return (
    <Container>
      <Heading my={3} fontFamily="inherit">
        Search books by category
      </Heading>
      <CategoryPills
        categories={categories.map((category) => ({
          name: category.list_name,
          encodedName: category.list_name_encoded,
        }))}
      />
    </Container>
  );
};

export default Categories;
