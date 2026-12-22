"use client";
import { handleSetDefaultAddress } from "@/lib/address";
import { Checkbox } from "@chakra-ui/react";
import { useRouter } from "next/navigation";

interface Props {
  id: string;
  checked: boolean;
}

const SetDefaultAddressCheckBox = ({ id, checked }: Props) => {
  const router = useRouter();

  const handleClick = async () => {
    await handleSetDefaultAddress(id);
    router.refresh();
  };
  return (
    <Checkbox.Root
      onClick={handleClick}
      checked={checked}
      colorPalette="orange"
      cursor="pointer"
      size="sm"
    >
      <Checkbox.Label color={checked ? "orange.fg" : "fg.subtle"}>
        Set default
      </Checkbox.Label>
      <Checkbox.HiddenInput />
      <Checkbox.Control />
    </Checkbox.Root>
  );
};

export default SetDefaultAddressCheckBox;
