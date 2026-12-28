import { serializeOrderWithItems } from "@/app/orders"
import OrdersTable from "@/app/orders/OrdersTable"
import { Avatar, Box, Container, Heading, HStack, Separator, Stack, Text } from "@chakra-ui/react"
import { getUserDetailsWithOrders } from "./useinfoActions"
import UserAddress from "./UserAddress"
import { UserInfoPageProps } from "./userinfoTypes"

const UserInfo = async ({ searchParams }: UserInfoPageProps) => {
  const { userId } = await searchParams

  const user = await getUserDetailsWithOrders(userId)
  if (!user) return <div>User not found</div>

  const defaultAddress = user.addresses.find((address) => address.isDefault)
  const orders = user.orders.map(serializeOrderWithItems)

  return (
    <Container my={8}>
      <Stack gap={6}>
        <Box
          p={4}
          rounded="md"
          border="1px solid"
          borderColor="border"
          _hover={{ bg: "teal.subtle/50" }}
          bg="bg.subtle/50"
        >
          <Heading mb={2} color="teal.fg">
            User Information
          </Heading>
          <Separator mb={4} />
          <HStack gap={4}>
            <Avatar.Root size="2xl">
              <Avatar.Fallback name={user.name} />
              <Avatar.Image src={user.image || undefined} />
            </Avatar.Root>
            <Stack gap={-2}>
              <Heading>{user.name}</Heading>
              <Text>{user.email}</Text>
            </Stack>
          </HStack>
        </Box>

        {defaultAddress && (
          <Box
            p={4}
            rounded="md"
            border="1px solid"
            borderColor="border"
            bg="bg.subtle/50"
            _hover={{ bg: "teal.subtle/50" }}
          >
            <Heading mb={2} color="teal.fg">
              Default Address
            </Heading>
            <Separator mb={4} />
            {<UserAddress {...defaultAddress} />}
          </Box>
        )}

        <Box
          p={4}
          rounded="md"
          border="1px solid"
          borderColor="border"
          bg="bg.subtle/50"
          _hover={{ bg: "teal.subtle/50" }}
        >
          <Heading mb={2} color="teal.fg">
            Orders
          </Heading>
          <Separator mb={4} />
          <OrdersTable
            orders={orders}
            height="500px"
            border="1px solid"
            borderColor="border.muted"
            rounded="sm"
          />
        </Box>
      </Stack>
    </Container>
  )
}

export default UserInfo
