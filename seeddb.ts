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

const priceBetween50And100 = () => {
  return Math.floor(Math.random() * 50) + 50; // random price between 50 and 100
};
const createBooks = async (data: List) => {
  await Promise.all(
    data.books.map(async (book) => {
      const createdBook = await prisma.book.upsert({
        where: {
          isbn13: book.primary_isbn13,
        },

        update: {},

        create: {
          author: book.author,
          image: book.book_image,
          description: book.description,
          price: priceBetween50And100(),
          title: book.title,
          isbn13: book.primary_isbn13,
          isbn10: book.primary_isbn10,
          createdAt: book.created_date,
          updatedAt: book.updated_date,
          publisher: book.publisher
        },
      });

      await prisma.nytBook.upsert({
        where: { bookId: createdBook.id },

        update: {
          rank: book.rank,
          weeksOnList: book.weeks_on_list,
          listId: data.list_id,
        },

        create: {
          rank: book.rank,
          weeksOnList: book.weeks_on_list,
          bookId: createdBook.id,
          listId: data.list_id,
        },
      });
    }),
  );
};

const categories: Categories[] = [
  "combined-print-and-e-book-fiction",
  "combined-print-and-e-book-nonfiction",
  "hardcover-fiction",
  "hardcover-nonfiction",
  "trade-fiction-paperback",
  "advice-how-to-and-miscellaneous",
  "childrens-middle-grade-hardcover",
  "picture-books",
  "series-books",
  "young-adult-hardcover",
  "audio-fiction",
  "audio-nonfiction",
  "business-books",
  "graphic-books-and-manga",
  "middle-grade-paperback-monthly",
  "young-adult-paperback-monthly",
];
const seedDB = async (listName: Categories) => {
  const books = await client
    .get<FetchResponse<List>>(`current/${listName}.json`)
    .then((res) => res.data.results);

  console.log(books);

  await createBookList(books);
  await createBooks(books);
};

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const run = async () => {
  for (const category of categories) {
    try {
      console.log(`Seeding ${category}...`);

      await seedDB(category);

      console.log(`Finished ${category}`);

      await sleep(15000); // wait 15 seconds between API requests
    } catch (e) {
      console.error(`Failed to seed category ${category}:`, e);
    }
  }

  console.log("Seeding complete");
  process.exit(0);
};

run()
  .then(() => {
    console.log("Seeding complete");
    process.exit(0);
  })
  .catch((e) => {
    console.error("Failed to seed database:", e);
    process.exit(1);
  });
