"use client";
import { ROUTES } from "@/constants";
import { createAddress, updateAddress } from "@/lib/address";
import {
  addressInputSchema,
  type AddressForEdit,
  type AddressInputData,
} from "@/zod/adressformSchema";
import { Button, Field, Input, Stack } from "@chakra-ui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

interface Props {
  address?: AddressForEdit;
}

const addressInputFields: {
  name: keyof AddressInputData;
  placeholder: string;
}[] = [
  { name: "fullName", placeholder: "Full Name" },
  { name: "mobileNumber", placeholder: "Mobile Number" },
  { name: "addressLine1", placeholder: "Address Line 1" },
  { name: "addressLine2", placeholder: "Address Line 2" },
  { name: "city", placeholder: "City" },
  { name: "state", placeholder: "State" },
  { name: "postalCode", placeholder: "Postal Code" },
  { name: "country", placeholder: "Country" },
];

const AddressForm = ({ address }: Props) => {
  // Initialize the form with react-hook-form and zod validation
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressInputData>({
    defaultValues: address,
    resolver: zodResolver(addressInputSchema),
  });
  const router = useRouter();

  const onSubmit = async (data: AddressInputData) => {
    if (address) {
      await updateAddress(address.id, data);
    } else {
      await createAddress(data);
    }
    router.push(ROUTES.addresses);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap={2} my={4}>
        {addressInputFields.map(({ name, placeholder }) => (
          <Field.Root key={name} invalid={!!errors[name]}>
            <Input {...register(name)} placeholder={placeholder} />
            <Field.ErrorText>{errors[name]?.message}</Field.ErrorText>
          </Field.Root>
        ))}
        <Button colorPalette="orange" variant="surface" type="submit">
          Submit
        </Button>
      </Stack>
    </form>
  );
};

export default AddressForm;
