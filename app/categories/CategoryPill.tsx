"use client";

import { useEffect, useState } from "react";
import { Book } from "@/interfaces";
import { Button, Grid, HStack } from "@chakra-ui/react";
import VerticalCard from "@/components/verticalcard/VerticalCard";
import { API_ROUTES } from "@/constants";

type Category = {
  name: string;
  encodedName: string;
};

export const CategoryPills = ({ categories }: { categories: Category[] }) => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    categories[0] ?? null,
  );
  const [books, setBooks] = useState<Book[] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = async (category: Category) => {
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_ROUTES.categories}?name=${encodeURIComponent(category.encodedName)}`,
      );

      if (!response.ok) {
        throw new Error("Unable to load books for this category.");
      }

      const categoryBooks = (await response.json()) as Book[];
      setBooks(categoryBooks);
    } catch (fetchError) {
      console.error("Failed to fetch category books", fetchError);
      setError("Unable to load books for this category.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const defaultCategory = categories[0];
    if (!defaultCategory) return;

    void (async () => {
      setIsLoading(true);

      try {
        const response = await fetch(
          `${API_ROUTES.categories}?name=${encodeURIComponent(defaultCategory.encodedName)}`,
        );

        if (!response.ok) {
          throw new Error("Unable to load books for this category.");
        }

        setBooks((await response.json()) as Book[]);
      } catch (fetchError) {
        console.error("Failed to fetch category books", fetchError);
        setError("Unable to load books for this category.");
      } finally {
        setIsLoading(false);
      }
    })();
  }, [categories]);

  const selectCategory = (category: Category) => {
    setSelectedCategory(category);
    setBooks(null);
    setError(null);
    void fetchBooks(category);
  };

  return (
    <>
      <HStack flexWrap="wrap">
        {categories.map((category) => (
          <CategoryPill
            key={category.name}
            category={category.name}
            isSelected={selectedCategory?.name === category.name}
            onSelect={() => void selectCategory(category)}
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
  );
};

const CategoryPill = ({
  category,
  isSelected,
  onSelect,
}: {
  category: string;
  isSelected: boolean;
  onSelect: () => void;
}) => (
  <Button
    rounded="full"
    variant="outline"
    colorPalette={isSelected ? "orange" : "gray"}
    onClick={onSelect}
  >
    {category}
  </Button>
);
