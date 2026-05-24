import { Box, Heading, VStack } from "@chakra-ui/react";

import GoogleSignInButton from "@/components/auth/SignIn";

export default function LoginPage() {
  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      px={4}
    >
      <VStack gap={6} w="full" maxW="sm">
        <Heading size="lg">Sign in</Heading>

        <GoogleSignInButton />
      </VStack>
    </Box>
  );
}
