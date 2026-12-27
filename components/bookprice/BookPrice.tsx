import { Box, Text } from "@chakra-ui/react"
import type { BoxProps } from "@chakra-ui/react"
import { formatPrice, getDiscountedPrice } from "@/utils/price"

interface BookPriceProps extends BoxProps {
  price: number
  /** Discount percentage. Omit or pass 0 to show the plain price. */
  discount?: number
  mtneg?: boolean
}

const BookPrice = ({ price, discount = 0, mtneg, ...props }: BookPriceProps) => {
  const hasDiscount = discount > 0
  const discountedPrice = getDiscountedPrice(price, discount)

  return (
    <Box display="flex" flexWrap="wrap-reverse" color="orange.fg" {...props}>
      <Text as="span" fontWeight="bold">
        {formatPrice(hasDiscount ? discountedPrice : price)}
      </Text>
      {hasDiscount && (
        <Text
          as="s"
          ml={2}
          mt={mtneg ? -3 : 0}
          color="fg.muted"
          fontSize="0.85em"
          textDecoration="line-through"
        >
          {formatPrice(price)}
        </Text>
      )}
    </Box>
  )
}

export default BookPrice
