import { Button } from "@chakra-ui/react";
import { API_ROUTES } from "@/constants";
const CheckoutButton = () => {
  return (
    <form
      action={API_ROUTES.checkoutSessions}
      method="POST"
      style={{ width: "100%" }}
    >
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
          _hover={{ bg: "orange.muted" }}
        >
          Proceed to Checkout
        </Button>
      </section>
    </form>
  );
};

export default CheckoutButton;
