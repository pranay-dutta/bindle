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

const clearCart = async (cartId: string) => {
  return await prisma.cartItem.deleteMany({
    where: { cartId: cartId },
  });
};

export { clearCart, getOrCreateCart };
