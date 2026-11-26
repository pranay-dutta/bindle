import { Box, Button, HStack, Link, Stack, Text } from "@chakra-ui/react";
import SetDefaultAddressCheckBox from "./SetDefaultAddressCheckBox";
import DeleteAddressButton from "./DeleteAddressButton";
import { editAddressPath } from "@/constants";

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
  createdAt: Date;
  updatedAt: Date;
}

const AddressCard = ({
  id,
  fullName,
  mobileNumber,
  addressLine1,
  addressLine2,
  city,
  state,
  postalCode,
  country,
  isDefault,
  createdAt,
  updatedAt,
}: AddressCardProps) => {
  return (
    <Stack
      w="sm"
      borderWidth="1px"
      borderColor={isDefault ? "orange.border" : "border"}
      fontSize="sm"
      overflow="hidden"
      _hover={{ bg: "orange.subtle/50" }}
      transition="all 0.3s ease-in-out"
      gap={0.5}
      p={2}
      position="relative"
    >
      <Text fontWeight="bold" fontSize="xl">
        {fullName}
      </Text>
      <Text>{mobileNumber}</Text>
      <Text>{addressLine1}</Text>
      {addressLine2 && <Text>{addressLine2}</Text>}
      <Text>
        {city}, {state} {postalCode}
      </Text>
      <Text>{country}</Text>
      <Text fontSize="sm" color="fg.muted">
        Created: {createdAt.toLocaleDateString()} | Updated:{" "}
        {updatedAt.toLocaleDateString()}
      </Text>

      <Box position="absolute" top={2} right={2} gap={2}>
        <SetDefaultAddressCheckBox id={id} checked={isDefault} />
      </Box>

      <HStack mt={2}>
        <Link href={editAddressPath(id)} style={{ textDecoration: "none" }}>
          <Button colorPalette="orange" size="md" rounded="none">
            Edit Address
          </Button>
        </Link>
        <DeleteAddressButton id={id} />
      </HStack>
    </Stack>
  );
};

export default AddressCard;
