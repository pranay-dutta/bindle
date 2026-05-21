/*
  Warnings:

  - You are about to drop the column `productId` on the `cart_item` table. All the data in the column will be lost.
  - You are about to drop the column `amazon_product_url` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `author` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `book_image` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `list_id` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `primary_isbn10` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `primary_isbn13` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `nyt_book` table. All the data in the column will be lost.
  - You are about to drop the column `productId` on the `order_item` table. All the data in the column will be lost.
  - You are about to drop the `sale` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[cartId,bookId]` on the table `cart_item` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[bookId]` on the table `nyt_book` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[orderId,bookId]` on the table `order_item` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `bookId` to the `cart_item` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookId` to the `nyt_book` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bookId` to the `order_item` table without a default value. This is not possible if the table is not empty.
  - Added the required column `price` to the `order_item` table without a default value. This is not possible if the table is not empty.
  - Added the required column `quantity` to the `order_item` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "cart_item" DROP CONSTRAINT "cart_item_cartId_fkey";

-- DropForeignKey
ALTER TABLE "nyt_book" DROP CONSTRAINT "nyt_book_list_id_fkey";

-- DropForeignKey
ALTER TABLE "order_item" DROP CONSTRAINT "order_item_orderId_fkey";

-- DropIndex
DROP INDEX "cart_item_productId_key";

-- DropIndex
DROP INDEX "nyt_book_primary_isbn13_key";

-- DropIndex
DROP INDEX "order_item_productId_key";

-- AlterTable
ALTER TABLE "cart_item" DROP COLUMN "productId",
ADD COLUMN     "bookId" TEXT NOT NULL,
ALTER COLUMN "quantity" SET DEFAULT 1;

-- AlterTable
ALTER TABLE "nyt_book" DROP COLUMN "amazon_product_url",
DROP COLUMN "author",
DROP COLUMN "book_image",
DROP COLUMN "description",
DROP COLUMN "list_id",
DROP COLUMN "price",
DROP COLUMN "primary_isbn10",
DROP COLUMN "primary_isbn13",
DROP COLUMN "title",
ADD COLUMN     "bookId" TEXT NOT NULL,
ADD COLUMN     "listId" INTEGER,
ADD COLUMN     "rank" INTEGER,
ADD COLUMN     "weeksOnList" INTEGER;

-- AlterTable
ALTER TABLE "order_item" DROP COLUMN "productId",
ADD COLUMN     "bookId" TEXT NOT NULL,
ADD COLUMN     "price" INTEGER NOT NULL,
ADD COLUMN     "quantity" INTEGER NOT NULL;

-- DropTable
DROP TABLE "sale";

-- CreateTable
CREATE TABLE "book" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "author" TEXT NOT NULL,
    "image" TEXT NOT NULL,
    "description" TEXT,
    "price" INTEGER NOT NULL,
    "isbn10" TEXT,
    "isbn13" TEXT,

    CONSTRAINT "book_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "book_isbn13_key" ON "book"("isbn13");

-- CreateIndex
CREATE UNIQUE INDEX "cart_item_cartId_bookId_key" ON "cart_item"("cartId", "bookId");

-- CreateIndex
CREATE UNIQUE INDEX "nyt_book_bookId_key" ON "nyt_book"("bookId");

-- CreateIndex
CREATE UNIQUE INDEX "order_item_orderId_bookId_key" ON "order_item"("orderId", "bookId");

-- AddForeignKey
ALTER TABLE "cart_item" ADD CONSTRAINT "cart_item_cartId_fkey" FOREIGN KEY ("cartId") REFERENCES "cart"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "cart_item" ADD CONSTRAINT "cart_item_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "book"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item" ADD CONSTRAINT "order_item_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order_item" ADD CONSTRAINT "order_item_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "book"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "nyt_book" ADD CONSTRAINT "nyt_book_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "book"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "nyt_book" ADD CONSTRAINT "nyt_book_listId_fkey" FOREIGN KEY ("listId") REFERENCES "nyt_book_list"("id") ON DELETE SET NULL ON UPDATE CASCADE;
