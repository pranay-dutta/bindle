"use client";

import { Button } from "@chakra-ui/react";
import { FcGoogle } from "react-icons/fc";
import { authClient } from "@/lib/betterauth/auth-client";

export default function GoogleSignInButton() {
  const signIn = async () => {
    await authClient.signIn.social({ provider: "google", callbackURL: "/" });
  };

  return (
    <Button
      onClick={signIn}
      size="lg"
      width="full"
      height="12"
      variant="outline"
      borderColor="border.emphasized"
      gap={3}
      fontSize="md"
      justifyContent="center"
    >
      <FcGoogle size={20} />
      Continue with Google
    </Button>
  );
}
