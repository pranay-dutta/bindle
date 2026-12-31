import { prisma } from "@/lib/prisma"
import { cache } from "react"

const RELATED_BOOKS_LIMIT = 12

/** Get book and its related books */
export const getBook = cache(async (id: string) =>
  prisma.book.findUnique({
    where: { id },
    include: {
      nytBook: {
        include: {
          list: {
            include: {
              nyt_books: {
                include: { book: true },
                take: RELATED_BOOKS_LIMIT + 1,
              },
            },
          },
        },
      },
    },
  })
)

export type BookWithRelations = NonNullable<Awaited<ReturnType<typeof getBook>>>

/** Get related books for a given book */
export const getRelatedBooks = async (book: BookWithRelations) => {
  const list = book.nytBook?.list
  const fromList =
    list?.nyt_books
      .map(({ book: listBook }) => listBook)
      .filter((listBook) => listBook.id !== book.id)
      .slice(0, RELATED_BOOKS_LIMIT) ?? []

  if (list && fromList.length > 0) {
    return { title: `More from ${list.list_name}`, books: fromList }
  }

  const sameAuthor = await prisma.book.findMany({
    where: {
      author: { equals: book.author, mode: "insensitive" },
      id: { not: book.id },
    },
    orderBy: { title: "asc" },
    take: RELATED_BOOKS_LIMIT,
  })

  if (sameAuthor.length > 0) {
    return { title: `More by ${book.author}`, books: sameAuthor }
  }

  const newestBooks = await prisma.book.findMany({
    where: { id: { not: book.id } },
    orderBy: { createdAt: "desc" },
    take: RELATED_BOOKS_LIMIT,
  })

  return { title: "You may also like", books: newestBooks }
}

/** Get the quantity of a specific book in a user's cart */
export const getBookQtyInCart = async (cartId: string, bookId: string) => {
  const cartItem = await prisma.cartItem.findUnique({
    where: {
      cartId_bookId: { cartId, bookId },
    },
  })
  return cartItem?.quantity ?? 0
}
