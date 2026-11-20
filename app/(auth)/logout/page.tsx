"use client";

import { Button } from "@chakra-ui/react";
import { authClient } from "@/lib/betterauth/auth-client";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push(ROUTES.login);
        },
      },
    });
  };

  return (
    <Button type="button" onClick={handleLogout} variant="outline">
      Logout
    </Button>
  );
}
