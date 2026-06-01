import { Box, Heading } from "@chakra-ui/react";
import { requireAdmin } from "@/lib/betterauth/server";

const AdminPage = async () => {
  const session = await requireAdmin();
  if (!session)
    return (
      <Box>
        <Heading>Unauthorized</Heading>
      </Box>
    );

  return (
    <Box>
      <Heading>Welcome to Admin page</Heading>
    </Box>
  );
};

export default AdminPage;
