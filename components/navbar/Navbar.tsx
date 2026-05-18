import { Flex, Button, Span, Text } from "@chakra-ui/react";
import { BsCart2 } from "react-icons/bs";
import SearchInput from "../searchinput/SearchInput";

const Navbar = () => {
  return (
    <Flex
      justify="space-between"
      p={5}
      gap={3}
      borderBottom="1px solid"
      borderBottomColor="gray.50"
    >
      <Text fontSize="xl" fontWeight="semibold">
        Bin<Span color="orange.500">dle</Span>
      </Text>

      <SearchInput />
      <Button rounded="none" colorPalette="orange" variant="ghost" size="sm">
        Your Cart
        <BsCart2 />
      </Button>
    </Flex>
  );
};

export default Navbar;
