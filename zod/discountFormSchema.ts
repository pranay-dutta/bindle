import { z } from "zod"

/** Define the Zod schema for the discount form data */
export const discountFormSchema = z.object({
  discountPercentage: z
    .number({ error: "Discount percentage must be a number" })
    .min(1, { error: "Discount percentage must be at least 1" })
    .max(100, { error: "Discount percentage cannot exceed 100" }),
})

export type DiscountFormData = z.infer<typeof discountFormSchema>
