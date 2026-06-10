"use client";
import { deleteAddress } from "@/lib/address";
import { Button, Dialog, Portal } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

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

const DeleteDialog = ({
  isOpen,
  onClose,
  onDelete,
}: {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
}) => {
  return (
    <Dialog.Root open={isOpen}>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Delete Address</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <p>
                Are you sure you want to delete this address? This action cannot
                be undone.
              </p>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button onClick={onClose} variant="outline">
                  Cancel
                </Button>
              </Dialog.ActionTrigger>
              <Button onClick={onDelete} colorPalette="red">
                Delete
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
};
