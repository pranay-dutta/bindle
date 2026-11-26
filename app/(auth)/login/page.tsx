import { Box, Flex, Heading, Stack, Text } from "@chakra-ui/react";

import GoogleSignInButton from "@/components/auth/SignIn";
import BindleLogo from "@/components/brand/BindleLogo";
import { ColorModeButton } from "@/components/ui/color-mode";

export default function LoginPage() {
  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="bg.subtle"
      px={4}
      py={10}
      position="relative"
    >
      <ColorModeButton position="absolute" top={4} right={4} />

      <Stack gap={8} w="full" maxW="sm" align="center">
        <BindleLogo size="md" />

        <Box
          w="full"
          bg="bg.panel"
          borderWidth="1px"
          borderColor="border.subtle"
          rounded="2xl"
          shadow="sm"
          p={{ base: 6, sm: 8 }}
        >
          <Stack gap={6}>
            <Stack gap={2} textAlign="center">
              <Heading size="xl">Sign in to Bindle</Heading>
              <Text fontSize="sm" color="fg.muted" lineHeight="tall">
                Continue with your Google account to access your cart, orders
                and saved addresses.
              </Text>
            </Stack>

            <GoogleSignInButton />
          </Stack>
        </Box>

        <Text fontSize="xs" color="fg.muted" textAlign="center">
          By continuing you agree to Bindle&apos;s terms of service and privacy
          policy.
        </Text>
      </Stack>
    </Flex>
  );
}
