"use client"
import BookPrice from "@/components/bookprice/BookPrice"
import { API_ROUTES } from "@/constants"
import { Book } from "@/interfaces"
import { toNormalCase } from "@/utils"
import { Box, Button, HStack, SimpleGrid, Stack, Text } from "@chakra-ui/react"
import Image from "next/image"
import { useEffect, useState } from "react"
import { IoIosCheckmarkCircle } from "react-icons/io"
import DiscountSubmissionForm from "./DiscountSubmissionForm"

/** Grid for displaying non-discounted products. */
const NonDiscountedProductsGrid = () => {
  const [books, setBooks] = useState<Book[]>([])
  const [selectedBooks, setSelectedBooks] = useState<Set<string>>(new Set())
  const [openPanel, setOpenPanel] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  useEffect(() => {
    /**Get non-discounted products from admin /api route. */
    const fetchNonDiscountedProducts = async () => {
      try {
        const response = await fetch(API_ROUTES.admin.nonDiscountedProducts)
        const data = await response.json()
        setBooks(data.books)
      } catch (error) {
        console.error("Failed to fetch non-discounted products", error)
      }
    }
    fetchNonDiscountedProducts()
  }, [isSubmitted])

  /** Handle click and use set to efficiently manage selected books. */
  const handleClick = (bookId: string) => {
    setSelectedBooks((prev) => {
      const next = new Set(prev)
      if (next.has(bookId)) {
        next.delete(bookId)
      } else {
        next.add(bookId)
      }
      return next
    })
  }

  return (
    <Box position="relative">
      <SimpleGrid columns={{ base: 2, md: 4 }} gap={4} pr={4}>
        {books.map((book) => (
          <Stack
            key={book.id}
            gap={2}
            borderRadius="md"
            onClick={() => handleClick(book.id)}
            position="relative"
            cursor="pointer"
            p={2}
          >
            <Box position="relative" aspectRatio={2 / 3}>
              <Image src={book.image} alt={book.title} fill sizes="33vw" />
              {selectedBooks.has(book.id) && (
                <IoIosCheckmarkCircle
                  style={{
                    position: "absolute",
                    right: -6,
                    top: -6,
                    color: "red",
                    fontSize: "1.5rem",
                  }}
                />
              )}
            </Box>
            <Text fontSize="sm">{toNormalCase(book.title)}</Text>
            <BookPrice price={book.price} discount={book.discount} fontSize="sm" />
          </Stack>
        ))}
      </SimpleGrid>

      {/* Only show add discount when at least one book is selected */}
      {selectedBooks.size > 0 && (
        <HStack
          p={3}
          bottom={2}
          width="100%"
          position="sticky"
          justifyContent="space-around"
          bgGradient="to-r"
          gradientFrom="red.emphasized/90"
          gradientTo="red.subtle/50"
          rounded="md"
        >
          <Box color="whiteAlpha.900" fontSize="md">
            {selectedBooks.size} selected
          </Box>
          <Button colorPalette="red" variant="solid" onClick={() => setOpenPanel(!openPanel)}>
            Add to Discount
          </Button>
          <DiscountSubmissionForm
            bookIds={Array.from(selectedBooks)}
            openPanel={openPanel}
            setOpenPanel={setOpenPanel}
            setSubmitted={setIsSubmitted}
            setSelectedBooks={setSelectedBooks}
          />
        </HStack>
      )}
    </Box>
  )
}

export default NonDiscountedProductsGrid
