import { Categories } from "@/interfaces";
import { prisma } from "@/lib/prisma";
import HorizontalBookSlider from "./HorizontalBookSlider";

const HorizontalSection = async ({ listName }: { listName: Categories }) => {
  const data = await prisma.nytBookList.findMany({
    where: { list_name_encoded: listName },
    include: { books: true },
  });

  if (!data || data.length === 0) {
    return <div>No data found for the specified category.</div>;
  }
  const books = data[0].books;

  return <HorizontalBookSlider books={books} />;
};

export default HorizontalSection;
