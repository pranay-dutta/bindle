"use client"

import { API_ROUTES } from "@/constants"
import { Button, Field, HStack, NumberInput } from "@chakra-ui/react"
import axios from "axios"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import { FiCheck } from "react-icons/fi"

type FormValues = {
  quantity: number
}

type UpdateQuantityProps = {
  quantity: number
  cartId: string
  cartItemId: string
  size: "xs" | "sm" | "md" | "lg"
}

const UpdateQuantity = ({ quantity, cartItemId, size }: UpdateQuantityProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ defaultValues: { quantity } })
  const router = useRouter()

  const onSubmit = handleSubmit(async (data) => {
    const curQuantity = Number(data.quantity) //updated quantity

    if (curQuantity < 1 || curQuantity > 10) return
    if (curQuantity === quantity) return //no change in quantity

    try {
      await axios.patch(API_ROUTES.cartItem, { itemId: cartItemId, quantity: curQuantity })
      router.refresh()
    } catch (error) {
      console.error("Failed to update quantity", error)
    }
  })

  return (
    <form onSubmit={onSubmit}>
      <HStack gap="2" position="relative" mx={2}>
        <Field.Root invalid={!!errors.quantity}>
          <Controller
            name="quantity"
            control={control}
            render={({ field }) => (
              <NumberInput.Root
                size={size}
                rounded="none"
                width="100px"
                disabled={field.disabled}
                name={field.name}
                value={field.value.toString()}
                min={1}
                max={10}
                onValueChange={({ value }) => {
                  field.onChange(value)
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
          size={size}
          type="submit"
          variant="surface"
          colorPalette={isSubmitting || quantity === 10 ? "gray" : "orange"}
          disabled={isSubmitting}
        >
          <FiCheck />
        </Button>
      </HStack>
    </form>
  )
}

export default UpdateQuantity
