import { DATE_LOCALE } from "@/constants";
import type { BookWithRelations } from "./bookActions";

const formatDate = (value: Date) =>
  value.toLocaleDateString(DATE_LOCALE, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

/** Get book details for display */
export const getBookDetails = (book: BookWithRelations) =>
  [
    { label: "Publisher", value: book.publisher },
    { label: "ISBN-10", value: book.isbn10 },
    { label: "ISBN-13", value: book.isbn13 },
    {
      label: "Added to Bindle",
      value: book.createdAt ? formatDate(book.createdAt) : null,
    },
    { label: "Category", value: book.nytBook?.list.list_name },
  ].filter((detail): detail is { label: string; value: string } =>
    Boolean(detail.value),
  );
