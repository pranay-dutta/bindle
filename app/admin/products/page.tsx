import { prisma } from "@/lib/prisma"
import { Container, Heading, Stack } from "@chakra-ui/react"
import ProductTable from "../components/ProductsTable"
import ChakraPagination from "../components/ChakraPagination"
import { ProductsPageProps } from "./productsTypes"

/** ProductsPage component that displays a paginated list of products.  */
const ProductsPage = async ({ searchParams }: ProductsPageProps) => {
  const { page, sort_by, order } = await searchParams
  const currentPage = parseInt(page) || 1
  const pageSize = 8

  const orderBy = { [sort_by ?? "title"]: order ?? "asc" }

  const products = await prisma.book.findMany({
    skip: (currentPage - 1) * pageSize,
    take: pageSize,
    orderBy: orderBy,
  })
  const totalProducts = await prisma.book.count()

  return (
    <Container mt={10}>
      <Stack width="full" gap={5}>
        <Heading size="xl">Products</Heading>
        <ProductTable products={products} />

        <ChakraPagination count={totalProducts} pageSize={pageSize} page={currentPage} />
      </Stack>
    </Container>
  )
}

export default ProductsPage
