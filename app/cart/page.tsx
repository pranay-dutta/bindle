import { requireSession } from "@/lib/betterauth/server"
import { getOrCreateCart } from "@/lib/cart"
import { getAllCartItems } from "@/lib/cartitem"
import { Box, Container, Flex } from "@chakra-ui/react"
import EmptyCart from "./EmptyCart"
import MyOrder from "./MyOrder"
import MyShoppingCart from "./MyShoppingCart"

export const dynamic = "force-dynamic"

/** Page that shows the user's shopping cart and order summary */
const CartPage = async () => {
  const session = await requireSession()
  if (!session) return <EmptyCart />

  const cart = await getOrCreateCart(session.user.id)
  const items = await getAllCartItems(cart.id)
  const reversedItems = items.sort((a, b) => b.quantity - a.quantity)

  return (
    <Container maxW="10xl">
      <Flex direction={{ md: "row", base: "column" }} gap={4}>
        <Box flex={1}>
          <MyShoppingCart items={reversedItems} />
        </Box>
        <Box flex={1}>
          <MyOrder items={reversedItems} />
        </Box>
      </Flex>
    </Container>
  )
}
export default CartPage
