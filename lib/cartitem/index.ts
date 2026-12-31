import { prisma } from "../prisma"

const getAllCartItems = async (cartId: string) => {
  const items = await prisma.cartItem.findMany({
    where: { cartId },
    include: { book: true },
  })
  return items
}

const getCartItemId = async (cartId: string, bookId: string) => {
  const item = await prisma.cartItem.findFirst({
    where: { cartId, bookId },
  })
  return item?.id || null
}

const getCartItemQty = async (cartId: string, bookId: string) => {
  const item = await prisma.cartItem.findFirst({
    where: { cartId, bookId },
  })
  return item?.quantity || 0
}

const updateOrCreateCartItem = async (cartId: string, bookId: string) => {
  const qty = await getCartItemQty(cartId, bookId)
  if (qty >= 10) return null

  const item = await prisma.cartItem.upsert({
    where: { cartId_bookId: { cartId, bookId } },
    update: { quantity: { increment: 1 } },
    create: { cartId, bookId },
  })
  return item
}

const hasCartItem = async (cartId: string, bookId: string) => {
  const item = await prisma.cartItem.findFirst({
    where: { cartId, bookId },
  })
  return item
}

const createCartItem = async (cartId: string, bookId: string) => {
  const newItem = await prisma.cartItem.create({
    data: {
      cartId,
      bookId,
    },
  })
  return newItem
}

const deleteCartItem = async (cartId: string, itemId: string) => {
  return await prisma.cartItem.delete({
    where: { id: itemId, cartId },
  })
}

const updateCartItemQty = async (cartId: string, itemId: string, quantity: number) => {
  const item = await prisma.cartItem.update({
    where: { id: itemId, cartId },
    data: { quantity },
  })
  return item
}

export {
  getAllCartItems,
  getCartItemQty,
  getCartItemId,
  createCartItem,
  deleteCartItem,
  updateCartItemQty,
  hasCartItem,
  updateOrCreateCartItem,
}
