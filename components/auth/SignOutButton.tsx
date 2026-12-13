"use client";

import { Button } from "@chakra-ui/react";
import { authClient } from "@/lib/betterauth/auth-client";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants";

export default function SignOutButton() {
  const router = useRouter();

  const signOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push(ROUTES.login);
        },
      },
    });
  };
  return (
    <Button onClick={signOut} type="button" variant="outline">
      Logout
    </Button>
  );
}
