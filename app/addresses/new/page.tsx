import { Box, Container } from "@chakra-ui/react";
import AddressTabs from "../AddressTabs";
import AddressForm from "../AddressForm";

const AddressNewPage = async () => {
  return (
    <Container>
      <Box my={10}>
        <AddressTabs defaultValue="new" />
        <AddressForm />
      </Box>
    </Container>
  );
};

export default AddressNewPage;
