import { ROUTES } from "@/constants"
import { Box, Button, Container, EmptyState } from "@chakra-ui/react"
import Link from "next/link"

/* Placeholder for when a book is not found */
const BookNotFound = () => (
  <Box bg="bg.subtle" minH="calc(100vh - 8rem)" py={{ base: 8, md: 12 }}>
    <Container maxW="7xl">
      <EmptyState.Root minH="16rem" bg="bg" borderWidth="1px">
        <EmptyState.Content>
          <EmptyState.Indicator />
          <EmptyState.Title>Book not found</EmptyState.Title>
          <EmptyState.Description>
            The book you are looking for may have been removed or is no longer available.
          </EmptyState.Description>
          <Button asChild colorPalette="orange" mt={2}>
            <Link href={ROUTES.categories}>Browse books</Link>
          </Button>
        </EmptyState.Content>
      </EmptyState.Root>
    </Container>
  </Box>
)

export default BookNotFound
