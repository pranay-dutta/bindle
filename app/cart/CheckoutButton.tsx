import { Button } from "@chakra-ui/react";
const CheckoutButton = () => {
  return (
    <form
      action="/api/checkout_sessions"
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
          _hover={{ bg: "orange.200" }}
        >
          Proceed to Checkout
        </Button>
      </section>
    </form>
  );
};

export default CheckoutButton;
