import { Avatar, Box, Container, Heading, Stack } from "@chakra-ui/react";
import { requireAdmin } from "@/lib/betterauth/server";
import { auth } from "@/lib/betterauth/auth";
import { headers } from "next/headers";
import type { UserWithRole } from "better-auth/client/plugins";

interface Props {
  searchParams: Promise<{ page: string }>;
}

const UsersPage = async ({ searchParams }: Props) => {
  const adminSession = await requireAdmin();
  if (!adminSession)
    return (
      <Box my={10} textAlign="center">
        <Heading fontFamily="inherit" color="red.500">
          You are not authorized to view this page
        </Heading>
      </Box>
    );

  const { page } = await searchParams;
  const currentPage = parseInt(page) || 1;
  const pageSize = 12;

  const { total, users } = await auth.api.listUsers({
    query: {
      limit: pageSize,
      offset: (currentPage - 1) * pageSize,
    },
    headers: await headers(),
  });

  return (
    <Container maxW="10xl" mt={10}>
      <Stack width="full" gap={5}>
        <Heading size="xl" fontFamily="inherit">
          Users
        </Heading>
        <ChakraTable users={users} />
        <ChakraPagination
          count={total}
          pageSize={pageSize}
          page={currentPage}
        />
      </Stack>
    </Container>
  );
};

export default UsersPage;

import { Table } from "@chakra-ui/react";
import ChakraPagination from "../components/ChakraPagination";
import Link from "next/link";
import { adminUserInfoPath } from "@/constants";

const ChakraTable = async ({ users }: { users: UserWithRole[] }) => {
  return (
    <Table.Root size="sm" interactive>
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader>Avatar</Table.ColumnHeader>
          <Table.ColumnHeader>Name</Table.ColumnHeader>
          <Table.ColumnHeader>Email</Table.ColumnHeader>
          <Table.ColumnHeader>Role</Table.ColumnHeader>
          <Table.ColumnHeader textAlign="end">Updated At</Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {users.map((user) => (
          <Table.Row
            _hover={{ cursor: "pointer" }}
            className="group"
            key={user.id}
            position="relative"
          >
            <Table.Cell>
              <Link
                href={adminUserInfoPath(user.id)}
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 1,
                }}
                aria-label={`View ${user.name}`}
              />
              <Avatar.Root
                size="xs"
                _groupHover={{
                  outline: "2px solid",
                  outlineColor: "orange.600",
                }}
              >
                <Avatar.Fallback name={user.name} />
                <Avatar.Image src={user.image ?? undefined} />
              </Avatar.Root>
            </Table.Cell>
            <Table.Cell _groupHover={{ color: "orange.600" }}>
              {user.name}
            </Table.Cell>
            <Table.Cell _groupHover={{ color: "orange.600" }}>
              {user.email}
            </Table.Cell>
            <Table.Cell _groupHover={{ color: "orange.600" }}>
              {user.role}
            </Table.Cell>
            <Table.Cell textAlign="end" _groupHover={{ color: "orange.600" }}>
              {new Date(user.updatedAt).toLocaleDateString()}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
};
