import { z } from "zod";

/**
 * Fields collected by the address form.
 *
 * Keep this separate from the Prisma record: `userId`, `isDefault`, and the
 * timestamps are owned by the server, never by the client.
 */
export const addressInputSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(1, { error: "At least one character is required" })
    .max(255, { error: "Maximum 255 characters allowed" }),
  mobileNumber: z
    .string()
    .regex(/^[6-9]\d{9}$/, { error: "Enter a valid 10 digit mobile number" }),
  addressLine1: z
    .string()
    .trim()
    .min(10, { error: "Address line 1 must be at least 10 characters long" })
    .max(255, { error: "Address line 1 must be at most 255 characters long" }),
  addressLine2: z
    .string()
    .trim()
    .max(255, { error: "Address line 2 must be at most 255 characters long" })
    .nullable()
    .transform((value) => (value ? value : null)),
  city: z
    .string()
    .trim()
    .min(2, { error: "City must be at least 2 characters long" })
    .max(255, { error: "City must be at most 255 characters long" }),
  state: z
    .string()
    .trim()
    .min(2, { error: "State must be at least 2 characters long" })
    .max(255, { error: "State must be at most 255 characters long" }),
  postalCode: z
    .string()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit PIN code"),
  country: z
    .string()
    .trim()
    .min(2, { error: "Country must be at least 2 characters long" })
    .max(255, { error: "Country must be at most 255 characters long" }),
});

export type AddressInputData = z.infer<typeof addressInputSchema>;

/** An address loaded for editing, flattened to the form fields plus its id. */
export type AddressForEdit = AddressInputData & { id: string };

/** A full address row as rendered in the list. */
export type AddressRecord = AddressForEdit & {
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
};
