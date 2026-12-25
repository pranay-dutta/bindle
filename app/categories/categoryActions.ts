import { API_ROUTES } from "@/constants"
import { Book } from "@/generated/prisma/browser"
import axios from "axios"
import { useEffect, useState } from "react"

/** Get books from the backend based on the selected category */
const useFetchBooksByCategory = (categoryEncodedName: string) => {
  const [books, setBooks] = useState<Book[] | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchBooks = async () => {
      setIsLoading(true)
      setError(null)
      setBooks(null)
      try {
        const resp = await axios.get<Book[]>(
          // encode uri component to handle special characters in category names
          `${API_ROUTES.categories}?name=${encodeURIComponent(categoryEncodedName)}`
        )
        //no response received
        if (!resp) {
          throw new Error("Unable to load books for this category.")
        }

        //no data found
        if (resp.data.length === 0) {
          throw new Error("No books found for this category.")
        }

        setBooks(resp.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : "An unexpected error occurred.")
      } finally {
        setIsLoading(false)
      }
    }
    fetchBooks()
  }, [categoryEncodedName])

  return { books, isLoading, error }
}

export { useFetchBooksByCategory }

