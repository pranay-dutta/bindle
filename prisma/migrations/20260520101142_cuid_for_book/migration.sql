/*
  Warnings:

  - You are about to drop the `NytBook` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `OpenLibBook` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Order` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `OrderItem` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Sale` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "NytBook" DROP CONSTRAINT "NytBook_list_id_fkey";

-- DropForeignKey
ALTER TABLE "Order" DROP CONSTRAINT "Order_userId_fkey";

-- DropForeignKey
ALTER TABLE "OrderItem" DROP CONSTRAINT "OrderItem_orderId_fkey";

-- DropTable
DROP TABLE "NytBook";

-- DropTable
DROP TABLE "OpenLibBook";

-- DropTable
DROP TABLE "Order";

-- DropTable
DROP TABLE "OrderItem";

-- DropTable
DROP TABLE "Sale";

-- CreateTable
CREATE TABLE "nyt_book" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "amazon_product_url" VARCHAR(255) NOT NULL,
    "book_image" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "primary_isbn10" TEXT NOT NULL,
    "primary_isbn13" TEXT NOT NULL,
    "list_id" INTEGER,

    CONSTRAINT "nyt_book_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "open_lib_book" (
    "title" TEXT NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "amazonProductUrl" VARCHAR(255) NOT NULL,
    "bookImage" VARCHAR(255) NOT NULL,
    "description" TEXT NOT NULL,
    "price" INTEGER NOT NULL,
    "primaryIsbn10" VARCHAR(255) NOT NULL,
    "primaryIsbn13" VARCHAR(255) NOT NULL,
    "workId" TEXT NOT NULL,

    CONSTRAINT "open_lib_book_pkey" PRIMARY KEY ("title")
);

-- CreateTable
CREATE TABLE "order" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "totalPrice" INTEGER NOT NULL,
    "userId" TEXT NOT NULL,

    CONSTRAINT "order_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "order_item" (
    "id" TEXT NOT NULL,
    "bookTitle" VARCHAR(255) NOT NULL,
    "quantity" INTEGER NOT NULL,
    "price" INTEGER NOT NULL,
    "image" VARCHAR(255) NOT NULL,
    "orderId" TEXT NOT NULL,

    CONSTRAINT "order_item_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sale" (
    "title" TEXT NOT NULL,
    "author" VARCHAR(255) NOT NULL,
    "bookImage" VARCHAR(255) NOT NULL,
    "salePercent" DOUBLE PRECISION NOT NULL,
    "isbn10" VARCHAR(255) NOT NULL,
    "isbn13" VARCHAR(255) NOT NULL,
    "price" INTEGER NOT NULL,

    CONSTRAINT "sale_pkey" PRIMARY KEY ("title")
);

-- CreateIndex
CREATE UNIQUE INDEX "nyt_book_primary_isbn13_key" ON "nyt_book"("primary_isbn13");

-- CreateIndex
CREATE UNIQUE INDEX "open_lib_book_workId_key" ON "open_lib_book"("workId");

-- AddForeignKey
ALTER TABLE "nyt_book" ADD CONSTRAINT "nyt_book_list_id_fkey" FOREIGN KEY ("list_id") REFERENCES "NytBookList"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order" ADD CONSTRAINT "order_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item" ADD CONSTRAINT "order_item_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
