"use client";

import { Button, Field, HStack, NumberInput } from "@chakra-ui/react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { API_ROUTES } from "@/constants";

type FormValues = {
  quantity: number;
};

const UpdateQuantity = ({
  quantity,
  cartId,
  itemId,
}: {
  quantity: number;
  cartId: string;
  itemId: string;
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { quantity } });
  const router = useRouter();

  const onSubmit = handleSubmit(async (data) => {
    const quantity = Number(data.quantity); //updated quantity
    await axios.patch(API_ROUTES.cartItem, { itemId, cartId, quantity });
    router.refresh();
  });

  return (
    <form onSubmit={onSubmit}>
      <HStack gap="2" position="relative">
        <Field.Root invalid={!!errors.quantity}>
          <Controller
            name="quantity"
            control={control}
            render={({ field }) => (
              <NumberInput.Root
                size="xs"
                rounded="none"
                width="100px"
                disabled={field.disabled}
                name={field.name}
                value={field.value.toString()}
                min={1}
                max={10}
                onValueChange={({ value }) => {
                  field.onChange(value);
                }}
              >
                <NumberInput.Control />
                <NumberInput.Input onBlur={field.onBlur} />
              </NumberInput.Root>
            )}
          />
          <Field.ErrorText>{errors.quantity?.message}</Field.ErrorText>
        </Field.Root>

        <Button
          size="xs"
          type="submit"
          colorPalette="orange"
          variant="subtle"
          disabled={isSubmitting}
        >
          Update
        </Button>
      </HStack>
    </form>
  );
};

export default UpdateQuantity;
