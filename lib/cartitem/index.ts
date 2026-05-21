import { prisma } from "../prisma";

const getAllCartItems = async (cartId: string) => {
  const items = await prisma.cartItem.findMany({
    where: { cartId },
    include: { book: true },
  });
  return items;
};

const hasCartItem = async (cartId: string, bookId: string) => {
  const item = await prisma.cartItem.findFirst({
    where: { cartId, bookId },
  });
  return !!item;
};

const createCartItem = async (cartId: string, bookId: string) => {
  const newItem = await prisma.cartItem.create({
    data: {
      cartId,
      bookId,
    },
  });
  return newItem;
};

const deleteCartItem = async (cartId: string, itemId: string) => {
  await prisma.cartItem.delete({
    where: { id: itemId, cartId },
  });
};

const updateCartItemQty = async (
  cartId: string,
  bookId: string,
  op: "increment" | "decrement",
) => {
  if (op === "decrement") {
    const item = await prisma.cartItem.update({
      where: { cartId_bookId: { cartId, bookId } },
      data: { quantity: { decrement: 1 } },
    });
    return item;
  } else {
    const item = await prisma.cartItem.update({
      where: { cartId_bookId: { cartId, bookId } },
      data: { quantity: { increment: 1 } },
    });
    return item;
  }
};

export {
  getAllCartItems,
  createCartItem,
  deleteCartItem,
  updateCartItemQty,
  hasCartItem,
};
