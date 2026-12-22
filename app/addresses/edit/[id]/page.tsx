import { Box, Container } from "@chakra-ui/react";
import AddressTabs from "../../AddressTabs";
import { getAddressById } from "@/lib/address";
import AddressForm from "../../AddressForm";

interface Props {
  params: Promise<{ id: string }>;
}
const AddressEditPage = async ({ params }: Props) => {
  const { id } = await params;
  const address = await getAddressById(id);

  if (!address) return <Box>Address not found</Box>;

  return (
    <Container>
      <Box my={10}>
        <AddressTabs defaultValue="edit" />
        <AddressForm address={address} />
      </Box>
    </Container>
  );
};

export default AddressEditPage;
