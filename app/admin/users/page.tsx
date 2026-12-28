import { requireAdmin } from "@/lib/betterauth/server"
import { Box, Container, Heading, Stack } from "@chakra-ui/react"
import ChakraPagination from "../components/ChakraPagination"
import { fetchAuthenticatedUsers } from "./usersActions"
import UserWithRoleTable from "./UserWithRoleTable"
import { UsersPageProps } from "./usersTypes"

const UsersPage = async ({ searchParams }: UsersPageProps) => {
  const adminSession = await requireAdmin()
  if (!adminSession)
    return (
      <Box my={10} textAlign="center">
        <Heading color="red.500">You are not authorized to view this page</Heading>
      </Box>
    )

  const { page } = await searchParams

  const currentPage = parseInt(page) || 1
  const pageSize = 12
  const { total, users } = await fetchAuthenticatedUsers(currentPage)

  return (
    <Container maxW="10xl" mt={10}>
      <Stack width="full" gap={5}>
        <Heading size="xl">Users</Heading>
        <UserWithRoleTable users={users} />
        <ChakraPagination count={total} pageSize={pageSize} page={currentPage} />
      </Stack>
    </Container>
  )
}

export default UsersPage
