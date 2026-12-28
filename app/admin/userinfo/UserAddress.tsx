import { Address } from "@/generated/prisma/client"
import { Grid, Stack, Text } from "@chakra-ui/react"

/**AddressCard component that displays a user's default address information.  */
const UserAddress = (a: Address) => {
  return (
    <Grid gridTemplateColumns="repeat(auto-fill, minmax(400px, 1fr))">
      <Stack p={2} gap={1}>
        <Text color="fg.muted">Full Name</Text>
        <Text fontWeight="medium">{a.fullName}</Text>
      </Stack>
      <Stack p={2} gap={1}>
        <Text color="fg.muted">Mobile Number</Text>
        <Text fontWeight="medium">{a.mobileNumber}</Text>
      </Stack>
      <Stack p={2} gap={1}>
        <Text color="fg.muted">Address</Text>
        <Text fontWeight="medium">{a.addressLine1}</Text>
      </Stack>
      {a.addressLine2 && (
        <Stack p={2} gap={1}>
          <Text color="fg.muted">Address Line 2</Text>
          <Text fontWeight="medium">{a.addressLine2}</Text>
        </Stack>
      )}
      <Stack p={2} gap={1}>
        <Text color="fg.muted">City, State, Postal Code</Text>
        <Text fontWeight="medium">
          {a.city}, {a.state} {a.postalCode}
        </Text>
      </Stack>
      <Stack p={2} gap={1}>
        <Text color="fg.muted">Country</Text>
        <Text fontWeight="medium">{a.country}</Text>
      </Stack>
    </Grid>
  )
}

export default UserAddress
