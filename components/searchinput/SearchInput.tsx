"use client";

import { Box, Button, Flex, Input, Spinner, Text } from "@chakra-ui/react";
import { SubmitEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CiSearch } from "react-icons/ci";
import { toNormalCase } from "@/utils";
import { API_ROUTES, ROUTES, bookPath } from "@/constants";

type SearchBook = {
  id: string;
  title: string;
  author: string;
  image: string;
};

const SearchInput = () => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState<SearchBook[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (trimmedQuery.length < 3) {
      return;
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(async () => {
      setIsLoading(true);
      setError(false);
      setIsOpen(true);

      try {
        const response = await fetch(
          `${API_ROUTES.books.search}?q=${encodeURIComponent(trimmedQuery)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(
            `Search request failed with status ${response.status}`,
          );
        }

        const data: { books?: SearchBook[] } = await response.json();
        setBooks(data.books ?? []);
      } catch (fetchError) {
        if (
          fetchError instanceof DOMException &&
          fetchError.name === "AbortError"
        ) {
          return;
        }

        console.error("Failed to fetch book suggestions", fetchError);
        setBooks([]);
        setError(true);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }, 200);

    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!searchRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const onSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    setIsOpen(false);
    router.push(`${ROUTES.search}?q=${encodeURIComponent(trimmedQuery)}&page=1`);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextQuery = event.target.value;
    const nextTrimmedQuery = nextQuery.trim();
    setQuery(nextQuery);
    setIsOpen(nextTrimmedQuery.length >= 3);

    if (nextTrimmedQuery.length < 3) {
      setBooks([]);
      setIsLoading(false);
      setError(false);
    } else {
      setBooks([]);
      setIsLoading(true);
      setError(false);
    }
  };

  return (
    <Box ref={searchRef} position="relative" w="100%" maxW="xl">
      <form onSubmit={onSubmit}>
        <Flex gap="2" w="100%">
          <Input
            placeholder="Search book..."
            value={query}
            onChange={handleChange}
            onFocus={() => {
              if (query.trim().length >= 3) setIsOpen(true);
            }}
            rounded="none"
            bg="bg.muted"
            outline="none"
            border="none"
            aria-label="Search books"
            aria-controls="book-search-suggestions"
            aria-expanded={isOpen}
          />
          <Button
            type="submit"
            colorPalette="orange"
            variant="subtle"
            rounded="none"
            aria-label="Search"
          >
            <CiSearch />
          </Button>
        </Flex>
      </form>

      {isOpen && (
        <Box
          id="book-search-suggestions"
          position="absolute"
          top="calc(100% + 0.5rem)"
          left={0}
          right={0}
          zIndex={10}
          bg="bg.panel"
          borderWidth="1px"
          borderColor="border"
          boxShadow="lg"
          role="listbox"
        >
          {isLoading ? (
            <Flex p={4} justify="center">
              <Spinner size="sm" colorPalette="orange" />
            </Flex>
          ) : error ? (
            <Text p={4} color="red.500" fontSize="sm">
              Unable to load suggestions.
            </Text>
          ) : books.length > 0 ? (
            books.map((book) => (
              <Box
                key={book.id}
                px={4}
                py={3}
                cursor="pointer"
                role="option"
                _hover={{ bg: "bg.emphasized" }}
                onClick={() => {
                  setIsOpen(false);
                  router.push(bookPath(book.id));
                }}
              >
                <Flex gap={3} align="center">
                  <Box
                    position="relative"
                    flexShrink={0}
                    w="10"
                    h="14"
                    overflow="hidden"
                  >
                    <Image
                      src={book.image}
                      alt=""
                      fill
                      sizes="40px"
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                  <Box minW={0}>
                    <Text fontWeight="medium" truncate>
                      {toNormalCase(book.title)}
                    </Text>
                    <Text fontSize="sm" color="fg.muted" truncate>
                      {book.author}
                    </Text>
                  </Box>
                </Flex>
              </Box>
            ))
          ) : (
            <Text p={4} color="fg.muted" fontSize="sm">
              No books found.
            </Text>
          )}
        </Box>
      )}
    </Box>
  );
};

export default SearchInput;
