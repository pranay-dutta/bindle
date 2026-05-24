"use client";

import { Button } from "@chakra-ui/react";
import { authClient } from "@/lib/betterauth/auth-client";
import { useRouter } from "next/navigation";

export default function GoogleSignOutButton() {
  const router = useRouter();

  const signOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };
  return (
    <Button onClick={signOut} variant="outline">
      Logout
    </Button>
  );
}
