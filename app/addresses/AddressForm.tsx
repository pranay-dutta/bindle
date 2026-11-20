"use client";
import { useForm } from "react-hook-form";
import { Button, Input, Stack } from "@chakra-ui/react";
import { createAddress, FormData, updateAddress } from "@/lib/address";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants";

interface Props {
  placeholderData?: FormData;
  userId: string;
}

const AddressForm = ({ placeholderData, userId }: Props) => {
  const { register, handleSubmit } = useForm<FormData>();
  const router = useRouter();
  const {
    fullName,
    mobileNumber,
    addressLine1,
    addressLine2,
    city,
    state,
    postalCode,
    country,
  } = placeholderData || {};

  const onSubmit = async (data: FormData) => {
    if (placeholderData) {
      await updateAddress(data, placeholderData.id);
    } else {
      await createAddress(data, userId);
    }
    router.push(ROUTES.addresses);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Stack gap={2} my={4}>
        <Input
          {...register("fullName")}
          placeholder="Full Name"
          defaultValue={fullName}
        />
        <Input
          {...register("mobileNumber")}
          placeholder="Mobile Number"
          defaultValue={mobileNumber}
        />
        <Input
          {...register("addressLine1")}
          placeholder="Address Line 1"
          defaultValue={addressLine1}
        />
        <Input
          {...register("addressLine2")}
          placeholder="Address Line 2"
          defaultValue={addressLine2 as string}
        />
        <Input {...register("city")} placeholder="City" defaultValue={city} />
        <Input
          {...register("state")}
          placeholder="State"
          defaultValue={state}
        />
        <Input
          {...register("postalCode")}
          placeholder="Postal Code"
          defaultValue={postalCode}
        />
        <Input
          {...register("country")}
          placeholder="Country"
          defaultValue={country}
        />
        <Button colorPalette="orange" variant="surface" type="submit">
          Submit
        </Button>
      </Stack>
    </form>
  );
};

export default AddressForm;
