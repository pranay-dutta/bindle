import type { Book } from "@/generated/prisma/browser"

/**
 * Book shape consumed by the releases UI.
 *
 * Dates are `Date` when passed directly from a server component and ISO
 * strings when the book comes back from the JSON API.
 */
export type ReleaseBook = Omit<Book, "createdAt" | "updatedAt"> & {
  createdAt: Date | string | null
  updatedAt: Date | string | null
}

export type ReleasesResponse = {
  books: ReleaseBook[]
  hasMore: boolean
}

/** Props for the ReleasesGrid component. */
export type ReleasesGridProps = {
  initialBooks: ReleaseBook[]
  initialHasMore: boolean
}
