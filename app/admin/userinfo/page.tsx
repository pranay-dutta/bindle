import OrdersTable from "@/app/orders/OrdersTable";
import { prisma } from "@/lib/prisma";
import {
  Avatar,
  Box,
  Container,
  Grid,
  Heading,
  HStack,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";

interface Props {
  searchParams: Promise<{ userId: string }>;
}
const UserInfo = async ({ searchParams }: Props) => {
  const { userId } = await searchParams;

  // Fetch all information user information from the database using Prisma
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      orders: { include: { orderItems: { include: { book: true } } } },
      addresses: true,
    },
  });
  if (!user) return <div>User not found</div>;

  const defaultAddress = user.addresses.find((address) => address.isDefault);
  const orders = user.orders;

  return (
    <Container my={8}>
      <Stack gap={6}>
        <Box
          p={4}
          rounded="md"
          border="1px solid"
          borderColor="gray.200"
          _hover={{ bg: "teal.50/50" }}
          bg="gray.50/50"
        >
          <Heading fontFamily="inherit" mb={2} color="teal.500">
            User Information
          </Heading>
          <Separator mb={4} />
          <HStack gap={4}>
            <Avatar.Root size="2xl">
              <Avatar.Fallback name={user.name} />
              <Avatar.Image src={user.image || undefined} />
            </Avatar.Root>
            <Stack gap={-2}>
              <Heading fontFamily="inherit">{user.name}</Heading>
              <Text>{user.email}</Text>
            </Stack>
          </HStack>
        </Box>

        {defaultAddress && (
          <Box
            p={4}
            rounded="md"
            border="1px solid"
            borderColor="gray.200"
            bg="gray.50/50"
            _hover={{ bg: "teal.50/50" }}
          >
            <Heading fontFamily="inherit" mb={2} color="teal.500">
              Default Address
            </Heading>
            <Separator mb={4} />
            {<AddressCard {...defaultAddress} />}
          </Box>
        )}

        <Box
          p={4}
          rounded="md"
          border="1px solid"
          borderColor="gray.200"
          bg="gray.50/50"
          _hover={{ bg: "teal.50/50" }}
        >
          <Heading fontFamily="inherit" mb={2} color="teal.500">
            Orders
          </Heading>
          <Separator mb={4} />
          <OrdersTable
            orders={orders}
            height="500px"
            border="1px solid"
            borderColor="gray.100"
            rounded="sm"
          />
        </Box>
      </Stack>
    </Container>
  );
};

export default UserInfo;

interface AddressCardProps {
  id: string;
  fullName: string;
  mobileNumber: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}
const AddressCard = ({
  fullName,
  mobileNumber,
  addressLine1,
  addressLine2,
  city,
  state,
  postalCode,
  country,
}: AddressCardProps) => {
  return (
    <Grid gridTemplateColumns="repeat(auto-fill, minmax(400px, 1fr))">
      <Stack p={2} gap={1}>
        <Text color="gray.500">Full Name</Text>
        <Text fontWeight="medium">{fullName}</Text>
      </Stack>
      <Stack p={2} gap={1}>
        <Text color="gray.500">Mobile Number</Text>
        <Text fontWeight="medium">{mobileNumber}</Text>
      </Stack>
      <Stack p={2} gap={1}>
        <Text color="gray.500">Address</Text>
        <Text fontWeight="medium">{addressLine1}</Text>
      </Stack>
      {addressLine2 && (
        <Stack p={2} gap={1}>
          <Text color="gray.500">Address Line 2</Text>
          <Text fontWeight="medium">{addressLine2}</Text>
        </Stack>
      )}
      <Stack p={2} gap={1}>
        <Text color="gray.500">City, State, Postal Code</Text>
        <Text fontWeight="medium">
          {city}, {state} {postalCode}
        </Text>
      </Stack>
      <Stack p={2} gap={1}>
        <Text color="gray.500">Country</Text>
        <Text fontWeight="medium">{country}</Text>
      </Stack>
    </Grid>
  );
};
