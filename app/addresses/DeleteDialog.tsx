import { Button, Dialog, Portal } from "@chakra-ui/react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onDelete: () => void;
}

const DeleteDialog = ({ isOpen, onClose, onDelete }: Props) => {
  return (
    <Dialog.Root size="xs" placement="center" open={isOpen}>
      <Portal >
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
export default DeleteDialog;
