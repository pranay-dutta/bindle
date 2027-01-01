"use client"

import { API_ROUTES } from "@/constants"
import type { Book } from "@/interfaces"
import { toNormalCase } from "@/utils"
import { productEditFormSchema, type ProductEditFormData } from "@/zod/productEditFormSchema"
import { Button, Dialog, Field, IconButton, Input, Portal, Stack, Text } from "@chakra-ui/react"
import { zodResolver } from "@hookform/resolvers/zod"
import axios from "axios"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { CiEdit } from "react-icons/ci"

/** Dialog form that lets an admin update a product's price and discount. */
const ProductEditForm = ({ book }: { book: Book }) => {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductEditFormData>({
    resolver: zodResolver(productEditFormSchema),
    defaultValues: {
      price: book.price,
      discount: book.discount,
    },
  })

  const handleOpenChange = (details: { open: boolean }) => {
    setOpen(details.open)
    //don't show error when dialog is closed
    if (!details.open) {
      setSubmitError(null)
    }
  }

  const onSubmit = async (data: ProductEditFormData) => {
    setSubmitError(null)
    try {
      await axios.patch(API_ROUTES.admin.products, {
        bookId: book.id,
        price: data.price,
        discount: data.discount,
      })
      setOpen(false)
      router.refresh()
    } catch (error) {
      console.error("Failed to update product", error)
      setSubmitError("Failed to update product. Please try again.")
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange} placement="center">
      <Dialog.Trigger asChild>
        <IconButton variant="ghost" colorPalette="orange" aria-label={`Edit ${book.title}`}>
          <CiEdit />
        </IconButton>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content as="form" onSubmit={handleSubmit(onSubmit)}>
            <Dialog.Header>
              <Dialog.Title>Edit Product</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body>
              <Stack gap={4}>
                <Text fontSize="sm" color="fg.muted">
                  {toNormalCase(book.title)}
                </Text>
                <Field.Root invalid={!!errors.price}>
                  <Field.Label>Price</Field.Label>
                  <Input
                    {...register("price", { valueAsNumber: true })}
                    type="number"
                    min={1}
                    step={1}
                    placeholder="Enter price"
                  />
                  <Field.ErrorText>{errors.price?.message}</Field.ErrorText>
                </Field.Root>
                <Field.Root invalid={!!errors.discount}>
                  <Field.Label>Discount (%)</Field.Label>
                  <Input
                    {...register("discount", { valueAsNumber: true })}
                    type="number"
                    min={0}
                    max={100}
                    step={1}
                    placeholder="Enter discount percentage (0 to 100)"
                  />
                  <Field.ErrorText>{errors.discount?.message}</Field.ErrorText>
                </Field.Root>
                {submitError && (
                  <Text color="red.500" fontSize="sm">
                    {submitError}
                  </Text>
                )}
              </Stack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button variant="outline">Cancel</Button>
              </Dialog.ActionTrigger>
              <Button colorPalette="orange" variant="surface" type="submit" loading={isSubmitting}>
                Save
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  )
}

export default ProductEditForm
