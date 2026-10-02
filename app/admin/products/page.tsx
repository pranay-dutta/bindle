import { prisma } from "@/lib/prisma";
import { Container, Heading, Stack } from "@chakra-ui/react";
import ProductTable from "../components/ProductsTable";
import ChakraPagination from "../components/ChakraPagination";

interface Props {
  searchParams: Promise<{
    page: string;
    sort_by?: "title" | "price" | "author";
    order?: "asc" | "desc";
  }>;
}

const ProductsPage = async ({ searchParams }: Props) => {
  const { page, sort_by, order } = await searchParams;
  const currentPage = parseInt(page) || 1;
  const pageSize = 8;

  const orderBy = { [sort_by ?? "title"]: order ?? "asc" };

  const products = await prisma.book.findMany({
    skip: (currentPage - 1) * pageSize,
    take: pageSize,
    orderBy: orderBy,
  });
  const totalProducts = await prisma.book.count();

  return (
    <Container mt={10}>
      <Stack width="full" gap={5}>
        <Heading size="xl" fontFamily="inherit">
          Products
        </Heading>
        <ProductTable products={products} />

        <ChakraPagination
          count={totalProducts}
          pageSize={pageSize}
          page={currentPage}
        />
      </Stack>
    </Container>
  );
};

export default ProductsPage;
