"use client";

import { IconButton } from "@chakra-ui/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { RxTrash } from "react-icons/rx";
import { useTransition } from "react";
import { API_ROUTES } from "@/constants";

const RemoveFromCartButton = ({ itemId }: { itemId: string }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const onRemoveFromCart = async () => {
    try {
      await axios.delete(API_ROUTES.cartItem, {
        data: { itemId },
      });

      startTransition(() => router.refresh());
    } catch (error) {
      console.error("Failed to remove from cart", error);
    }
  };

  return (
    <IconButton
      size="xs"
      borderRadius={0}
      aria-label="Remove from Cart"
      onClick={onRemoveFromCart}
      variant="ghost"
      _hover={{ bg: "orange.emphasized" }}
      loading={isPending}
      disabled={isPending}
    >
      <RxTrash />
    </IconButton>
  );
};

export default RemoveFromCartButton;
