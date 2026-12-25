"use client"

import { Button, SimpleGrid, Spinner, Text } from "@chakra-ui/react"
import ReleaseBookCard from "./ReleaseBookCard"
import type { ReleasesGridProps } from "./releasesTypes"
import { useReleases } from "./useReleases"

/** Component used to render newly released books in a grid layout. */
const ReleasesGrid = ({ initialBooks, initialHasMore }: ReleasesGridProps) => {
  const { books, hasMore, isLoading, error, loadMore, loadMoreRef } = useReleases({
    initialBooks,
    initialHasMore,
  })

  return (
    <>
      <SimpleGrid
        columns={{ base: 1, sm: 2, md: 3, lg: 4 }}
        gap={{ base: 5, md: 6 }}
        aria-label="New release books"
      >
        {books.map((book) => (
          <ReleaseBookCard key={book.id} book={book} />
        ))}
      </SimpleGrid>
      <div ref={loadMoreRef} aria-live="polite" style={{ minHeight: "4rem", paddingTop: "1.5rem" }}>
        {isLoading && <Spinner size="sm" />}
        {!isLoading && error && (
          <>
            <Text color="red.600" mb={2} textAlign="center">
              {error}
            </Text>
            <Button
              display="block"
              mx="auto"
              onClick={() => void loadMore()}
              colorPalette="orange"
              variant="outline"
              borderRadius={0}
            >
              Try again
            </Button>
          </>
        )}
        {!isLoading && !error && hasMore && (
          <Button
            display="block"
            mx="auto"
            onClick={() => void loadMore()}
            colorPalette="orange"
            variant="outline"
            borderRadius={0}
          >
            Load more releases
          </Button>
        )}
        {!isLoading && !error && !hasMore && (
          <Text color="fg.muted" pt={6} textAlign="center">
            You have reached the end of the releases.
          </Text>
        )}
      </div>
    </>
  )
}

export default ReleasesGrid
