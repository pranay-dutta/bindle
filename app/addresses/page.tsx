import { Box, Container, Flex } from "@chakra-ui/react"
import AddressTabs from "./AddressTabs"
import AddressCard from "./AddressCard"
import { getAllAddresses } from "@/lib/address"

const AddressPage = async () => {
  const addresses = await getAllAddresses()

  return (
    <Container>
      <Box my={10}>
        <AddressTabs defaultValue="addresses" />
        <Box mb={4}></Box>
        <Flex gap={4} wrap="wrap">
          {addresses.map((address) => (
            <AddressCard key={address.id} address={{ ...address }} />
          ))}
        </Flex>
      </Box>
    </Container>
  )
}

export default AddressPage
