import React from "react";
import VerticalBookSlider from "./VerticalBookSlider";
import { prisma } from "@/lib/prisma";
import { Categories } from "@/interfaces";

const VerticalSection = async ({ listName }: { listName: Categories }) => {
  const data = await prisma.nytBookList.findMany({
    where: { list_name_encoded: listName },
    include: { books: true },
  });

  if (!data || data.length === 0) {
    return <div>No data found for the specified category.</div>;
  }
  const books = data[0].books;

  return <VerticalBookSlider books={books} />;
};

export default VerticalSection;
