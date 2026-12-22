"use client";

import { deleteAddress } from "@/lib/address";
import { Button } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import DeleteDialog from "./DeleteDialog";

const DeleteAddressButton = ({ id }: { id: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    await deleteAddress(id);
    router.refresh();
  };

  return (
    <>
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        colorPalette="orange"
        size="md"
        rounded="none"
      >
        Delete Address
      </Button>
      <DeleteDialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onDelete={handleDelete}
      />
    </>
  );
};

export default DeleteAddressButton;