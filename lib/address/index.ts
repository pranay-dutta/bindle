"use server";

import { prisma } from "../prisma";
import { requireSession } from "../betterauth/server";
import {
  addressInputSchema,
  type AddressInputData,
} from "../../zod/adressformSchema";

/**
 * Marks an address as the user's default and clears the flag on every other
 * address they own. Ownership is derived from the session, so callers only
 * pass the id.
 */
const handleSetDefaultAddress = async (id: string) => {
  const { user } = await requireSession();

  const address = await prisma.address.findFirst({
    where: { id, userId: user.id },
    select: { id: true },
  });
  if (!address) return;

  await prisma.$transaction([
    prisma.address.updateMany({
      where: { userId: user.id },
      data: { isDefault: false },
    }),
    prisma.address.update({
      where: { id },
      data: { isDefault: true },
    }),
  ]);
};

const createAddress = async (input: AddressInputData) => {
  const { user } = await requireSession();
  const data = addressInputSchema.parse(input);

  await prisma.address.create({
    data: { ...data, userId: user.id },
  });
};

const updateAddress = async (id: string, input: AddressInputData) => {
  const { user } = await requireSession();
  const data = addressInputSchema.parse(input);

  const { count } = await prisma.address.updateMany({
    where: { id, userId: user.id },
    data,
  });
  if (count === 0) throw new Error("Address not found");
};

const deleteAddress = async (id: string) => {
  const { user } = await requireSession();

  const { count } = await prisma.address.deleteMany({
    where: { id, userId: user.id },
  });
  if (count === 0) throw new Error("Address not found");
};

/** Loads one of the current user's addresses, flattened for the edit form. */
const getAddressById = async (id: string) => {
  const { user } = await requireSession();

  return await prisma.address.findFirst({
    where: { id, userId: user.id },
    select: {
      id: true,
      fullName: true,
      mobileNumber: true,
      addressLine1: true,
      addressLine2: true,
      city: true,
      state: true,
      postalCode: true,
      country: true,
    },
  });
};

const getAllAddresses = async () => {
  const { user } = await requireSession();

  return await prisma.address.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });
};

const getDefaultAddress = async () => {
  const { user } = await requireSession();

  return await prisma.address.findFirst({
    where: { userId: user.id, isDefault: true },
  });
}

export {
  handleSetDefaultAddress,
  createAddress,
  updateAddress,
  getAddressById,
  getAllAddresses,
  getDefaultAddress,
  deleteAddress,
};
