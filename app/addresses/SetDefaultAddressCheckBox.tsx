"use client";
import { handleSetDefault } from "@/lib/address";
import { authClient } from "@/lib/betterauth/auth-client";
import { Checkbox } from "@chakra-ui/react";
import { useRouter } from "next/navigation";

interface Props {
  id: string;
  checked: boolean;
}

const SetDefaultAddressCheckBox = ({ id, checked }: Props) => {
  const { data } = authClient.useSession();
  const router = useRouter();

  const handleClick = () => {
    handleSetDefault(id, data?.user.id);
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
      <Checkbox.Label color={checked ? "orange.600" : "gray.400"}>
        Set default
      </Checkbox.Label>
      <Checkbox.HiddenInput />
      <Checkbox.Control />
    </Checkbox.Root>
  );
};

export default SetDefaultAddressCheckBox;
