import { prisma } from "@/lib/prisma";
import { Container, HStack, ScrollArea } from "@chakra-ui/react";

import DiscountedProduct from "./DiscountedProduct";
import NonDiscountedProductsGrid from "./NonDiscountedProductGrid";

const DiscountedProducts = async () => {
  const discountedProducts = await prisma.discount.findMany({
    include: {
      book: true,
    },
  });

  return (
    <Container mt={10} alignItems="center">
      {/* Display discounted products */}
      <HStack gap={10} height="70dvh" align="flex-start" flexWrap="wrap">
        <ScrollArea.Root maxW="xl" size="sm">
          <ScrollArea.Viewport>
            <ScrollArea.Content spaceY="4" textStyle="sm">
              {discountedProducts.map((discountedProduct) => (
                <DiscountedProduct
                  key={discountedProduct.id}
                  book={discountedProduct.book}
                  discountPercentage={discountedProduct.discountPercentage}
                />
              ))}
            </ScrollArea.Content>
          </ScrollArea.Viewport>
          <ScrollArea.Scrollbar bg="orange.subtle">
            <ScrollArea.Thumb bg="orange.solid" />
          </ScrollArea.Scrollbar>
          <ScrollArea.Corner />
        </ScrollArea.Root>

        {/* Products */}
        <ScrollArea.Root maxW="xl" size="sm">
          <ScrollArea.Viewport>
            <ScrollArea.Content textStyle="sm">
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
  );
};

export default DiscountedProducts;
