"use client";

import { authClient } from "@/lib/betterauth/auth-client";
import {
  Box,
  Button,
  HStack,
  Popover,
  Portal,
  Text,
  Flex,
} from "@chakra-ui/react";
import Link from "next/link";
import { GoContainer } from "react-icons/go";
import { PiAddressBookLight } from "react-icons/pi";
import GoogleSignOutButton from "../auth/SignOut";
import UserIcon from "../usericon/UserIcon";
import { BsCart2 } from "react-icons/bs";
import { ROUTES } from "@/constants";

const UserPopover = () => {
  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <Button variant="ghost" rounded="full" p={0}>
          <UserIcon />
        </Button>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Arrow />
            <Popover.Body>
              <UserPopoverMenu />
              <Box mt={3} borderTop="1px solid" borderTopColor="border.muted" />
              <Flex mt={3} gap={3} direction="column">
                <YourOrders />
                <YourCart />
                <YourAddress />
              </Flex>
              <Box my={3} borderTop="1px solid" borderTopColor="border.muted" />
              <GoogleSignOutButton />
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
};

const UserPopoverMenu = () => {
  const { data: session } = authClient.useSession();
  if (!session || !session.user) return null;

  const { name, email } = session.user;

  return (
    <Box>
      <HStack>
        <UserIcon />
        <Box>
          <Text>{email}</Text>
          <Text fontSize="sm" color="fg.subtle">
            {name}
          </Text>
        </Box>
      </HStack>
    </Box>
  );
};

const YourOrders = () => {
  return (
    <Link href={ROUTES.orders}>
      <Flex gap={4}>
        <GoContainer />
        <Text fontSize="md">Your Orders</Text>
      </Flex>
    </Link>
  );
};

const YourCart = () => {
  return (
    <Link href={ROUTES.cart}>
      <Flex gap={4}>
        <BsCart2 />
        <Text fontSize="md">Your Cart</Text>
      </Flex>
    </Link>
  );
};
const YourAddress = () => {
  return (
    <Link href={ROUTES.addresses}>
      <Flex gap={4}>
        <PiAddressBookLight />
        <Text fontSize="md">Your Address</Text>
      </Flex>
    </Link>
  );
};

export default UserPopover;
