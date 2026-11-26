import type { Metadata } from "next";
import { Box, Container, Grid, Stack } from "@chakra-ui/react";
import { toNormalCase } from "@/utils";
import { getBook, getRelatedBooks } from "./book-data";
import BookCover from "./BookCover";
import BookDetails from "./BookDetails";
import BookNotFound from "./BookNotFound";
import BookPurchasePanel from "./BookPurchasePanel";
import BookSummary from "./BookSummary";
import RelatedBooks from "./RelatedBooks";

interface Props {
  params: Promise<{ id: string }>;
}

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) return { title: "Book not found" };

  const title = toNormalCase(book.title);
  const description =
    book.description?.slice(0, 160) ??
    `Buy ${title} by ${book.author} from Bindle.`;

  return {
    title: `${title} by ${book.author}`,
    description,
    openGraph: {
      title: `${title} by ${book.author}`,
      description,
      type: "book",
      images: book.image ? [{ url: book.image, alt: title }] : undefined,
    },
  };
};

const BookDetailsPage = async ({ params }: Props) => {
  const { id } = await params;
  const book = await getBook(id);

  if (!book) return <BookNotFound />;

  const title = toNormalCase(book.title);
  const related = await getRelatedBooks(book);

  return (
    <Box bg="bg.subtle" minH="calc(100vh - 8rem)" py={{ base: 8, md: 12 }}>
      <Container maxW="7xl">
        <Grid
          templateColumns={{
            base: "1fr",
            lg: "minmax(0, 320px) minmax(0, 1fr)",
          }}
          gap={{ base: 8, md: 10 }}
          alignItems="start"
        >
          <BookCover book={book} title={title} />

          <Stack gap={{ base: 6, md: 8 }}>
            <BookSummary book={book} title={title} />
            <BookPurchasePanel book={book} />
            <BookDetails book={book} />
          </Stack>
        </Grid>

        <RelatedBooks title={related.title} books={related.books} />
      </Container>
    </Box>
  );
};

export default BookDetailsPage;
