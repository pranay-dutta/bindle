import { Button } from "@chakra-ui/react"
import { API_ROUTES } from "@/constants"
import type { ButtonProps } from "@chakra-ui/react"

/**
 * This button is used to checkout with current cart value and its items.
 * Create a payment session with stripe and redirect to stripe checkout page
 */
const CheckoutButton = (props?: ButtonProps) => {
  return (
    <form action={API_ROUTES.checkoutSessions} method="POST" style={{ width: "100%" }}>
      <section>
        <Button
          type="submit"
          role="link"
          width="full"
          alignSelf="flex-end"
          colorPalette="orange"
          transition="all 0.2s"
          variant="subtle"
          rounded="none"
          _hover={{ bg: "orange.700" }}
          color="white"
          bg="orange.800"
          {...props}
        >
          Proceed to Checkout
        </Button>
      </section>
    </form>
  )
}

export default CheckoutButton
