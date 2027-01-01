import { Box, Button, HStack, Link, Stack, Text } from "@chakra-ui/react"
import SetDefaultAddressCheckBox from "./SetDefaultAddressCheckBox"
import DeleteAddressButton from "./DeleteAddressButton"
import { editAddressPath } from "@/constants"
import type { AddressRecord } from "@/zod/adressformSchema"
import type { StackProps } from "@chakra-ui/react"

interface AddressCardProps {
  address: AddressRecord
  rest?: StackProps
}

const AddressCard = ({ address, rest }: AddressCardProps) => {
  return (
    <Stack
      w="sm"
      borderWidth="1px"
      borderColor={address.isDefault ? "orange.border" : "border"}
      fontSize="sm"
      overflow="hidden"
      _hover={{ bg: "orange.subtle/50" }}
      transition="all 0.3s ease-in-out"
      gap={0.5}
      p={2}
      position="relative"
      {...rest}
    >
      <Text fontWeight="bold" fontSize="xl">
        {address.fullName}
      </Text>
      <Text>{address.mobileNumber}</Text>
      <Text>{address.addressLine1}</Text>
      {address.addressLine2 && <Text>{address.addressLine2}</Text>}
      <Text>
        {address.city}, {address.state} {address.postalCode}
      </Text>
      <Text>{address.country}</Text>
      <Text fontSize="sm" color="fg.muted">
        Created: {address.createdAt.toLocaleDateString()} | Updated:{" "}
        {address.updatedAt.toLocaleDateString()}
      </Text>

      <Box position="absolute" top={2} right={2} gap={2}>
        <SetDefaultAddressCheckBox id={address.id} checked={address.isDefault} />
      </Box>

      <HStack mt={2}>
        <Link href={editAddressPath(address.id)} style={{ textDecoration: "none" }}>
          <Button colorPalette="orange" size="md" rounded="none">
            Edit Address
          </Button>
        </Link>
        <DeleteAddressButton id={address.id} />
      </HStack>
    </Stack>
  )
}

export default AddressCard
