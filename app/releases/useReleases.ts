"use client"

import { API_ROUTES } from "@/constants"
import axios from "axios"
import { useCallback, useEffect, useRef, useState } from "react"
import type { ReleaseBook, ReleasesResponse } from "./releasesTypes"

/**
 * Client-side state for the releases grid. Starts from the server-rendered
 * first page and appends further pages from `/api/releases`.
 */
export const useReleases = ({
  initialBooks,
  initialHasMore,
}: {
  initialBooks: ReleaseBook[]
  initialHasMore: boolean
}) => {
  const [books, setBooks] = useState<ReleaseBook[]>(initialBooks)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(initialHasMore)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const loadMoreRef = useRef<HTMLDivElement>(null)
  const isLoadingRef = useRef(false)

  const loadMore = useCallback(async () => {
    if (isLoadingRef.current || !hasMore) return

    isLoadingRef.current = true
    setIsLoading(true)
    setError(null)

    try {
      const response = await axios.get<ReleasesResponse>(API_ROUTES.releases, {
        params: { page: page + 1 },
      })
      const { books, hasMore } = response.data

      if (!Array.isArray(books)) {
        throw new Error("Unexpected releases response.")
      }

      setBooks((currentBooks) => [...currentBooks, ...books])
      setPage((currentPage) => currentPage + 1)
      setHasMore(hasMore)
    } catch {
      setError("Could not load more releases. Please try again.")
    } finally {
      isLoadingRef.current = false
      setIsLoading(false)
    }
  }, [hasMore, page])

  // Automatically load more releases when the user scrolls to the bottom of the list.
  useEffect(() => {
    const loadMoreElement = loadMoreRef.current
    if (!loadMoreElement) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void loadMore()
        }
      },
      { rootMargin: "240px" }
    )

    observer.observe(loadMoreElement)
    return () => observer.disconnect()
  }, [loadMore])

  return { books, hasMore, isLoading, error, loadMore, loadMoreRef }
}
