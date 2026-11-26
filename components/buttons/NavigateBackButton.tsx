"use client";

import { IconButton } from "@chakra-ui/react";
import { usePathname, useRouter } from "next/navigation";
import { IoArrowBack } from "react-icons/io5";

const NavigateBackButton = () => {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/home" || pathname === "/") return null;

  return (
    <IconButton
      position="absolute"
      top={{ base: 110, md: 105 }}
      left={{ base: 2, md: 6 }}
      size={{ base: "md", md: "lg" }}
      aria-label="Navigate back"
      onClick={() => router.back()}
      display="flex"
      alignItems="center"
      justifyContent="center"
      borderRadius="full"
      bg="bg.subtle"
      color="fg.muted"
      shadow="sm"
      _hover={{ color: "orange.fg", bg: "bg.subtle" }}
    >
      <IoArrowBack />
    </IconButton>
  );
};

export default NavigateBackButton;
