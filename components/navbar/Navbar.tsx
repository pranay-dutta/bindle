"use client";

import { Flex, Span, Text } from "@chakra-ui/react";
import SearchInput from "../searchinput/SearchInput";
import UserPopover from "../userpopover/UserPopover";

const Navbar = () => {
  return (
    <Flex
      justify="space-between"
      align="center"
      p={5}
      gap={3}
      borderBottom="1px solid"
      borderBottomColor="gray.50"
    >
      <Text fontSize="xl" fontWeight="semibold">
        Bin<Span color="orange.500">dle</Span>
      </Text>

      <SearchInput />
      <UserPopover />
    </Flex>
  );
};

export default Navbar;
