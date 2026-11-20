"use client";

import { Book } from "@/interfaces";
import { Button, SimpleGrid, Spinner, Text } from "@chakra-ui/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { API_ROUTES } from "@/constants";
import ReleaseBookCard from "./ReleaseBookCard";

type ReleaseBook = Book & {
  createdAt: Date | string | null;
  updatedAt: Date | string | null;
};

type ReleasesResponse = {
  books: ReleaseBook[];
  hasMore: boolean;
};

const ReleasesGrid = ({
  initialBooks,
  initialHasMore,
}: {
  initialBooks: ReleaseBook[];
  initialHasMore: boolean;
}) => {
  const [books, setBooks] = useState(initialBooks);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialHasMore);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadMoreRef = useRef<HTMLDivElement>(null);

  const loadMore = useCallback(async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_ROUTES.releases}?page=${page + 1}`);
      if (!response.ok) {
        throw new Error("Unable to load more releases.");
      }

      const data = (await response.json()) as ReleasesResponse;
      setBooks((currentBooks) => [...currentBooks, ...data.books]);
      setPage((currentPage) => currentPage + 1);
      setHasMore(data.hasMore);
    } catch (loadError) {
      console.error("Failed to load more releases:", loadError);
      setError("Could not load more releases. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [hasMore, isLoading, page]);

  useEffect(() => {
    const loadMoreElement = loadMoreRef.current;
    if (!loadMoreElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMore();
        }
      },
      { rootMargin: "240px" },
    );

    observer.observe(loadMoreElement);
    return () => observer.disconnect();
  }, [loadMore]);

  return (
    <>
      <SimpleGrid
        columns={{ base: 1, sm: 2, md: 3, lg: 4 }}
        gap={{ base: 4, md: 6 }}
      >
        {books.map((book) => (
          <ReleaseBookCard key={book.id} book={book} />
        ))}
      </SimpleGrid>
      <div
        ref={loadMoreRef}
        aria-live="polite"
        style={{ minHeight: "4rem", paddingTop: "1.5rem" }}
      >
        {isLoading && <Spinner size="sm" />}
        {!isLoading && error && (
          <>
            <Text color="red.600" mb={2} textAlign="center">
              {error}
            </Text>
            <Button
              display="block"
              mx="auto"
              onClick={() => loadMore()}
              colorPalette="orange"
              variant="outline"
            >
              Try again
            </Button>
          </>
        )}
        {!isLoading && !error && hasMore && (
          <Button
            display="block"
            mx="auto"
            onClick={() => loadMore()}
            colorPalette="orange"
            variant="outline"
          >
            Load more releases
          </Button>
        )}
        {!isLoading && !hasMore && (
          <Text color="fg.muted" pt={6} textAlign="center">
            You have reached the end of the releases.
          </Text>
        )}
      </div>
    </>
  );
};

export default ReleasesGrid;
