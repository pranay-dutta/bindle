/*
  Warnings:

  - You are about to drop the column `bookTitle` on the `cart_item` table. All the data in the column will be lost.
  - You are about to drop the column `image` on the `cart_item` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `cart_item` table. All the data in the column will be lost.
  - You are about to drop the column `bookTitle` on the `order_item` table. All the data in the column will be lost.
  - You are about to drop the column `image` on the `order_item` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `order_item` table. All the data in the column will be lost.
  - You are about to drop the column `quantity` on the `order_item` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[productId]` on the table `cart_item` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[productId]` on the table `order_item` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `productId` to the `cart_item` table without a default value. This is not possible if the table is not empty.
  - Added the required column `productId` to the `order_item` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "cart_item_cartId_bookTitle_key";

-- AlterTable
ALTER TABLE "cart_item" DROP COLUMN "bookTitle",
DROP COLUMN "image",
DROP COLUMN "price",
ADD COLUMN     "productId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "order_item" DROP COLUMN "bookTitle",
DROP COLUMN "image",
DROP COLUMN "price",
DROP COLUMN "quantity",
ADD COLUMN     "productId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "cart_item_productId_key" ON "cart_item"("productId");

-- CreateIndex
CREATE UNIQUE INDEX "order_item_productId_key" ON "order_item"("productId");
