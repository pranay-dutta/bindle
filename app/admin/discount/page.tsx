import { prisma } from "@/lib/prisma"
import { Container, HStack, ScrollArea } from "@chakra-ui/react"
import DiscountedProduct from "./DiscountedProduct"
import NonDiscountedProductsGrid from "./NonDiscountedProductGrid"

// use force-dynamic to ensure that latest data is fetched from the database on every request
export const dynamic = "force-dynamic"

/** This page displays discounted and non-discounted products. */
const DiscountPage = async () => {
  const discountedProducts = await prisma.book.findMany({ where: { discount: { gt: 0 } } })

  return (
    <Container mt={10} alignItems="center">
      <HStack gap={10} height="70dvh" align="flex-start" flexWrap="wrap">
        <ScrollArea.Root maxW="xl" size="sm">
          <ScrollArea.Viewport>
            <ScrollArea.Content spaceY="4" textStyle="sm">
              {/* Show discounted products */}
              {discountedProducts.map((discountedProduct) => (
                <DiscountedProduct key={discountedProduct.id} book={discountedProduct} />
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar bg="orange.subtle">
            <ScrollArea.Thumb bg="orange.solid" />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>

        <ScrollArea.Root maxW="xl" size="sm">
          <ScrollArea.Viewport>
            <ScrollArea.Content textStyle="sm">
              {/* Show non discounted products */}
              <NonDiscountedProductsGrid />
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar bg="orange.subtle">
            <ScrollArea.Thumb bg="orange.solid" />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>
      </HStack>
    </Container>
  )
}

export default DiscountPage
