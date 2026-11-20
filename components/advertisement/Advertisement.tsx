import { Categories } from "@/interfaces";
import { prisma } from "@/lib/prisma";
import AdvertisementSlider from "./AdvertisementSlider";
import AdvertisementHeading from "./AdvertisementHeading";
import { Box } from "@chakra-ui/react";

const Advertisement = async ({ listName }: { listName: Categories }) => {
  const data = await prisma.nytBookList.findMany({
    where: { list_name_encoded: listName },
    include: { nyt_books: { include: { book: true } } },
  });

  if (!data || data.length === 0) {
    return <div>No data found for the specified category.</div>;
  }
  const nyt_books = data[0].nyt_books;
  const books = nyt_books.map((nyt_book) => nyt_book.book);

  return (
    <Box>
      <AdvertisementHeading />
      <AdvertisementSlider books={books} />
    </Box>
  );
};

export default Advertisement;
