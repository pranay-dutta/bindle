"use client";

import { Button } from "@chakra-ui/react";
import { authClient } from "@/lib/auth-client";

export default function GoogleSignInButton() {
  const signIn = async () => {
    await authClient.signIn.social({ provider: "google", callbackURL: "/" });
  };

  return (
    <Button
      onClick={signIn}
      size="lg"
      width="full"
      colorPalette="red"
      variant="outline"
    >
      Continue with Google
    </Button>
  );
}
