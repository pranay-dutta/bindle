import { Book } from "@/generated/prisma/client"
import type { BookWithRelations } from "./bookActions"

export type RelatedBooksProps = {
  title: string
  books: Book[]
}

export type BookOverview = {
  book: BookWithRelations
  title: string
}
