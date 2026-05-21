import { prisma } from "../prisma";

const getOrCreateCart = async (userId: string) => {
  const cart = await prisma.cart.findUnique({
    where: { userId: userId },
  });

  if (cart) return cart;

  const newCart = await prisma.cart.create({
    data: { userId: userId },
  });

  return newCart;
};

export { getOrCreateCart };
