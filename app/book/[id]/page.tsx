import { toNormalCase } from "@/utils"
import { Box, Container, Grid, Stack } from "@chakra-ui/react"
import { Metadata } from "next"
import { getBook, getRelatedBooks } from "./bookActions"
import BookCover from "./BookCover"
import BookDescription from "./BookDescription"
import BookDetails from "./BookDetails"
import BookNotFound from "./BookNotFound"
import BookPurchasePanel from "./BookPurchasePanel"
import BookSummary from "./BookSummary"
import RelatedBooks from "./RelatedBooks"

interface Props {
  params: Promise<{ id: string }>
}

//** Displays the book details page including cover, summary, description, purchase panel, and related books */
const BookDetailsPage = async ({ params }: Props) => {
  const { id } = await params
  const book = await getBook(id)

  if (!book) return <BookNotFound />

  const title = toNormalCase(book.title)
  const related = await getRelatedBooks(book)

  return (
    <Box
      bg={{ base: "#fcfbf8", _dark: "#19181d" }}
      minH="calc(100vh - 8rem)"
      py={{ base: 10, md: 14, lg: 16 }}
    >
      <Container maxW="7xl" px={{ base: 5, md: 8, xl: 10 }}>
        <Box as="article">
          <Grid
            templateColumns={{
              base: "minmax(0, 1fr)",
              lg: "minmax(0, 22rem) minmax(0, 1fr)",
            }}
            columnGap={{ lg: 14, xl: 20 }}
            rowGap={{ base: 10, md: 12 }}
            alignItems="start"
          >
            <BookCover book={book} title={title} />

            <Stack gap={{ base: 7, md: 8 }} minW={0} maxW="2xl">
              <BookSummary book={book} title={title} />
              <BookDescription book={book} />
              <BookPurchasePanel book={book} />
            </Stack>
          </Grid>

          <BookDetails book={book} />
        </Box>

        <RelatedBooks title={related.title} books={related.books} />
      </Container>
    </Box>
  )
}

export default BookDetailsPage

/** Create metadata for a book */
export const createBookMetadata = async (id: string): Promise<Metadata> => {
  const book = await getBook(id)
  if (!book) return { title: "Book not found" }

  const title = toNormalCase(book.title)
  const description =
    book.description?.slice(0, 160) ?? `Buy ${title} by ${book.author} from Bindle.`

  return {
    title: `${title} by ${book.author}`,
    description,
    openGraph: {
      title: `${title} by ${book.author}`,
      description,
      type: "book",
      images: book.image ? [{ url: book.image, alt: title }] : undefined,
    },
  }
}
