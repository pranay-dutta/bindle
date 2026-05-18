import axios from "axios";
import type { Categories, FetchResponse, List } from "@/interfaces";
import { prisma } from "./lib/prisma";

const NYT_API_KEY = process.env.NYT_API_KEY;
const NYT_API_URL = process.env.NYT_API_URL;

if (!NYT_API_KEY || !NYT_API_URL) {
  throw new Error("Missing NYT environment variables");
}

const client = axios.create({
  baseURL: NYT_API_URL,
  params: {
    "api-key": NYT_API_KEY,
  },
});

const createBookList = async (data: List) => {
  await prisma.nytBookList.upsert({
    where: { id: data.list_id },
    create: {
      id: data.list_id,
      list_name: data.list_name,
      list_name_encoded: data.list_name_encoded,
    },
    update: {
      list_name: data.list_name,
      list_name_encoded: data.list_name_encoded,
    },
  });
};

const createBooks = async (data: List) => {
  await Promise.all(
    data.books.map(async (book) => {
      const currentBook = {
        list_id: data.list_id,
        author: book.author,
        amazon_product_url: book.amazon_product_url,
        book_image: book.book_image,
        description: book.description,
        price: Math.floor(Math.random() * 50) + 50,
        primary_isbn13: book.primary_isbn13,
        primary_isbn10: book.primary_isbn10,
        title: book.title,
      };

      await prisma.nytBook.upsert({
        where: {
          primary_isbn13: book.primary_isbn13,
        },
        update: currentBook,
        create: currentBook,
      });
    }),
  );
};

const seedDB = async () => {
  const listName: Categories = "young-adult-paperback-monthly";

  const books = await client
    .get<FetchResponse<List>>(`current/${listName}.json`)
    .then((res) => res.data.results);

  console.log("Fetched books:", books);

  await createBookList(books);
  await createBooks(books);
};

seedDB()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
