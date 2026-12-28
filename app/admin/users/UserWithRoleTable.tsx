import { adminUserInfoPath } from "@/constants"
import { Avatar, Table } from "@chakra-ui/react"
import { UserWithRole } from "better-auth/plugins"
import Link from "next/link"

const UserWithRoleTable = async ({ users }: { users: UserWithRole[] }) => {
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
                  outlineColor: "orange.solid",
                }}
              >
                <Avatar.Fallback name={user.name} />
                <Avatar.Image src={user.image ?? undefined} />
              </Avatar.Root>
            </Table.Cell>
            <Table.Cell _groupHover={{ color: "orange.fg" }}>{user.name}</Table.Cell>
            <Table.Cell _groupHover={{ color: "orange.fg" }}>{user.email}</Table.Cell>
            <Table.Cell _groupHover={{ color: "orange.fg" }}>{user.role}</Table.Cell>
            <Table.Cell textAlign="end" _groupHover={{ color: "orange.fg" }}>
              {new Date(user.updatedAt).toLocaleDateString()}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  )
}

export default UserWithRoleTable
