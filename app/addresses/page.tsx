import { Box, Container, Flex } from "@chakra-ui/react";
import AddressTabs from "./AddressTabs";
import AddressCard from "./AddressCard";
import { getAllAddresses } from "@/lib/address";
import { requireSession } from "@/lib/betterauth/server";

const AddressPage = async () => {
  const { user } = await requireSession();
  const addresses = await getAllAddresses(user.id);

  return (
    <Container>
      <Box my={10}>
        <AddressTabs defaultValue="addresses" />
        <Box mb={4}></Box>
        <Flex gap={4} wrap="wrap">
          {addresses.map((address) => (
            <AddressCard key={address.id} {...address} />
          ))}
        </Flex>
      </Box>
    </Container>
  );
};

export default AddressPage;
