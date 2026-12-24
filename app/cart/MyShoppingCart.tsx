import { Box, Heading, Separator, Span } from "@chakra-ui/react"
import { Fragment } from "react"
import { MyShoppingCartProps } from "./cartTypes"
import CartItem from "./CartItem"
import EmptyCart from "./EmptyCart"
import ScrollableContainer from "./ScrollableContainer"

/** shopping cart of the current logged-in user */
const MyShoppingCart = async ({ items }: MyShoppingCartProps) => {
  return (
    <Box>
      <Heading fontFamily="inherit" my={6}>
        My Shopping <Span color="orange.fg"> Cart</Span>
      </Heading>

      <ScrollableContainer
        size="sm"
        width="full"
        display="flex"
        gap={6}
        p={6}
        border="1px solid"
        borderColor="orange.subtle"
        transition="all 0.2s ease-in-out"
        _hover={{ bg: "orange.subtle/20" }}
      >
        {items.map((item) => (
          <Fragment key={item.id}>
            <CartItem {...item} book={item.book} />
            <Separator />
          </Fragment>
        ))}

        {items.length === 0 && <EmptyCart />}
      </ScrollableContainer>
    </Box>
  )
}

export default MyShoppingCart
