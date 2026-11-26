import {
  Badge,
  Box,
  Flex,
  Separator,
  SimpleGrid,
  Text,
} from "@chakra-ui/react";
import {
  TbRotateClockwise,
  TbShieldCheck,
  TbTruckDelivery,
} from "react-icons/tb";
import AddToCartButton from "@/components/buttons/AddToCartButton";
import BookPrice from "@/components/bookprice/BookPrice";
import { formatPrice, getDiscountedPrice } from "@/utils/price";
import type { BookWithRelations } from "./book-data";

const storeFeatures = [
  {
    icon: TbTruckDelivery,
    label: "Fast delivery",
    detail: "Dispatched within 2-3 days",
  },
  {
    icon: TbRotateClockwise,
    label: "Easy returns",
    detail: "Hassle-free return window",
  },
  {
    icon: TbShieldCheck,
    label: "Secure checkout",
    detail: "Payments handled by Stripe",
  },
];

const BookPurchasePanel = ({ book }: { book: BookWithRelations }) => {
  const price = getDiscountedPrice(book.price, book.discount);

  return (
    <Box
      bg="bg"
      borderWidth="1px"
      borderColor="border.subtle"
      shadow="sm"
      p={{ base: 5, md: 6 }}
    >
      <Flex align="baseline" gap={3} flexWrap="wrap">
        <BookPrice price={book.price} discount={book.discount} fontSize="3xl" />
        {book.discount > 0 && (
          <Badge colorPalette="green" size="sm">
            You save {formatPrice(book.price - price)}
          </Badge>
        )}
      </Flex>

      <AddToCartButton
        book={book}
        size="lg"
        mt={4}
        w={{ base: "full", sm: "max-content" }}
        px={8}
      />

      <Separator my={5} />

      <SimpleGrid columns={{ base: 1, sm: 3 }} gap={4}>
        {storeFeatures.map(({ icon: Icon, label, detail }) => (
          <Flex key={label} align="start" gap={2}>
            <Box color="orange.fg" mt={0.5} flexShrink={0}>
              <Icon size={20} />
            </Box>
            <Box>
              <Text fontSize="sm" fontWeight="medium">
                {label}
              </Text>
              <Text fontSize="xs" color="fg.muted">
                {detail}
              </Text>
            </Box>
          </Flex>
        ))}
      </SimpleGrid>
    </Box>
  );
};

export default BookPurchasePanel;
