import { Box, Text } from "@chakra-ui/react";
import type { BoxProps } from "@chakra-ui/react";
import { formatPrice, getDiscountedPrice } from "@/utils/price";

interface BookPriceProps extends BoxProps {
  price: number;
  /** Discount percentage. Omit or pass 0 to show the plain price. */
  discount?: number;
}

const BookPrice = ({ price, discount = 0, ...props }: BookPriceProps) => {
  const hasDiscount = discount > 0;
  const discountedPrice = getDiscountedPrice(price, discount);

  return (
    <Box display="inline-block" {...props}>
      <Text as="span" color="orange.600" fontWeight="bold">
        {formatPrice(hasDiscount ? discountedPrice : price)}
      </Text>
      {hasDiscount && (
        <Text
          as="s"
          ml={2}
          color="fg.muted"
          fontSize="0.85em"
          textDecoration="line-through"
        >
          {formatPrice(price)}
        </Text>
      )}
    </Box>
  );
};

export default BookPrice;
