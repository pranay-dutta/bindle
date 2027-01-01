import { z } from "zod"

/** Fields an admin can update for a product. */
export const productEditFormSchema = z.object({
  price: z
    .number({ error: "Price must be a number" })
    .int({ error: "Price must be a whole number" })
    .positive({ error: "Price must be greater than 0" }),
  discount: z
    .number({ error: "Discount must be a number" })
    .int({ error: "Discount must be a whole number" })
    .min(0, { error: "Discount cannot be negative" })
    .max(100, { error: "Discount percentage cannot exceed 100" }),
})

export type ProductEditFormData = z.infer<typeof productEditFormSchema>
