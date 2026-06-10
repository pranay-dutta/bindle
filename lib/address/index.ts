"use server";

import { prisma } from "../prisma";

export type FormData = {
  id: string;
  fullName: string;
  mobileNumber: string;
  addressLine1: string;
  addressLine2: string | null;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
};

const handleSetDefault = async (id: string, userId?: string) => {
  if (!userId) return;

  await prisma.address.updateMany({
    where: { userId },
    data: { isDefault: false },
  });
  await prisma.address.update({
    where: { id },
    data: { isDefault: true },
  });
};

const createAddress = async (data: FormData, userId: string) => {
  await prisma.address.create({
    data: {
      fullName: data.fullName,
      userId: userId,
      mobileNumber: data.mobileNumber,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      country: data.country,
    },
  });
};
const updateAddress = async (data: FormData, id: string) => {
  await prisma.address.update({
    where: { id },
    data: {
      fullName: data.fullName,
      mobileNumber: data.mobileNumber,
      addressLine1: data.addressLine1,
      addressLine2: data.addressLine2,
      city: data.city,
      state: data.state,
      postalCode: data.postalCode,
      country: data.country,
    },
  });
};
const deleteAddress = async (id: string) => {
  await prisma.address.delete({
    where: { id },
  });
};
const getAddressById = async (id: string) => {
  return await prisma.address.findUnique({
    where: { id },
  });
};

const getAllAddresses = async (userId: string) => {
  return await prisma.address.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
};

export {
  handleSetDefault,
  createAddress,
  updateAddress,
  getAddressById,
  getAllAddresses,
  deleteAddress,
};
