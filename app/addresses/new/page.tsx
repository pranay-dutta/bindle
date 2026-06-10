import { Box, Container } from "@chakra-ui/react";
import AddressTabs from "../AddressTabs";
import AddressForm from "../AddressForm";
import { requireSession } from "@/lib/betterauth/server";

const AddressNewPage = async () => {
  const { user } = await requireSession();

  return (
    <Container>
      <Box my={10}>
        <AddressTabs defaultValue="new" />
        <AddressForm userId={user.id} />
      </Box>
    </Container>
  );
};

export default AddressNewPage;
