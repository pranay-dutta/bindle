"use client"

import { authClient } from "@/lib/betterauth/auth-client"
import { Box, Button, HStack, Popover, Portal, Text, Flex, Badge, Stack } from "@chakra-ui/react"
import Link from "next/link"
import { GoContainer } from "react-icons/go"
import { PiAddressBookLight } from "react-icons/pi"
import SignOutButton from "../auth/SignOutButton"
import UserIcon from "../usericon/UserIcon"
import { BsCart2 } from "react-icons/bs"
import { ROUTES } from "@/constants"
import { RiAdminLine } from "react-icons/ri"

const UserPopover = () => {
  const { data: session } = authClient.useSession()
  if (!session || !session.user) return null

  const { name, email, createdAt, role } = session.user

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
              <UserPopoverMenu email={email} username={name} role={role} createdAt={createdAt} />
              <Box mt={3} borderTop="1px solid" borderTopColor="border.muted" />
              <Flex mt={3} gap={3} direction="column">
                {role === "admin" && <AdminDashboard />}
                <YourOrders />
                <YourCart />
                <YourAddress />
              </Flex>
              <Box my={3} borderTop="1px solid" borderTopColor="border.muted" />
              <SignOutButton />
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  )
}

const UserPopoverMenu = ({
  email,
  username,
  role,
  createdAt,
}: {
  email: string
  username: string
  role?: string | null
  createdAt: Date
}) => {
  return (
    <Box>
      <HStack alignItems="center" gap={4}>
        <Stack alignItems="center">
          <UserIcon />
          <Badge colorPalette={role === "admin" ? "red" : "gray"}>
            {role === "admin" ? "Admin" : "User"}
          </Badge>
        </Stack>
        <Box>
          <Text fontSize="md">{username}</Text>
          <Text color="fg.subtle" fontSize="sm">
            {email}
          </Text>
          <Text color="fg.subtle" fontSize="sm">
            Member since{" "}
            {createdAt.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </Text>
        </Box>
      </HStack>
    </Box>
  )
}

const AdminDashboard = () => {
  return (
    <Link href="/admin">
      <Flex gap={4} _hover={{ color: "orange.700" }}>
        <RiAdminLine />
        <Text fontSize="md">Admin Dashboard</Text>
      </Flex>
    </Link>
  )
}

const YourOrders = () => {
  return (
    <Link href={ROUTES.orders}>
      <Flex gap={4} _hover={{ color: "orange.700" }}>
        <GoContainer />
        <Text fontSize="md">Your Orders</Text>
      </Flex>
    </Link>
  )
}

const YourCart = () => {
  return (
    <Link href={ROUTES.cart}>
      <Flex gap={4} _hover={{ color: "orange.700" }}>
        <BsCart2 />
        <Text fontSize="md">Your Cart</Text>
      </Flex>
    </Link>
  )
}
const YourAddress = () => {
  return (
    <Link href={ROUTES.addresses}>
      <Flex gap={4} _hover={{ color: "orange.700" }}>
        <PiAddressBookLight />
        <Text fontSize="md">Your Address</Text>
      </Flex>
    </Link>
  )
}

export default UserPopover
