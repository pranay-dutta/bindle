import { Book } from "@/interfaces"
import { prisma } from "@/lib/prisma"

export type DiscountPageParams = { searchParams: Promise<{ sort?: string }> }

/** Fetches all books that have a discount  */
export const getDiscountedBooks = async (sortDirection: "asc" | "desc") => {
  const discountedBooks = await prisma.book.findMany({
    where: { discount: { gt: 0 } },
    orderBy: { discount: sortDirection },
  })
  return discountedBooks
}

/** Fetches the highest discount from a list of discounted books */
export const getHighestDiscount = async (discountedBooks: Book[]) => {
  const discountHighlight = Math.max(...discountedBooks.map((book) => book.discount), 0)
  return discountHighlight
}
