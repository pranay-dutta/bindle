"use client"

import VerticalCard from "@/components/verticalcard/VerticalCard"
import { Grid, HStack } from "@chakra-ui/react"
import { useRouter, useSearchParams } from "next/navigation"
import type { CategoryPillsProps } from "./categoriesTypes"
import { useFetchBooksByCategory } from "./categoryActions"
import CategoryPill from "./CategoryPill"

/** 
 * A component that displays a list of categories as pill 
 * shaped buttons and fetches books based on the selected category 
 */
export const CategoryPills = ({ categories }: CategoryPillsProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const selectedCategory = searchParams.get("c") ?? categories[0]?.encodedName ?? ""
  const { books, isLoading, error } = useFetchBooksByCategory(selectedCategory)

  const handleOnSelectCategory = (categoryEncodedName: string) => {
    if (categoryEncodedName !== selectedCategory) {
      router.push(`/categories?c=${encodeURIComponent(categoryEncodedName)}`)
    }
  }

  return (
    <>
      <HStack flexWrap="wrap">
        {categories.map((category) => (
          <CategoryPill
            key={category.name}
            category={category.name}
            isSelected={category.encodedName === selectedCategory}
            onSelect={() => handleOnSelectCategory(category.encodedName)}
          />
        ))}
      </HStack>
      {isLoading && <p>Loading books...</p>}
      {error && <p>{error}</p>}
      {books && (
        <Grid
          templateColumns={{
            base: "repeat(auto-fill, minmax(120px, 140px))",
            md: "repeat(auto-fill, 180px)",
          }}
          justifyContent="start"
          gap={4}
          mt={6}
          mb={8}
        >
          {books.map((book) => (
            <VerticalCard key={book.id} book={book} />
          ))}
        </Grid>
      )}
    </>
  )
}
