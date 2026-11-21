/*
  Warnings:

  - You are about to drop the `discount` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "discount" DROP CONSTRAINT "discount_bookId_fkey";

-- AlterTable
ALTER TABLE "book" ADD COLUMN     "discount" INTEGER DEFAULT 0;

-- DropTable
DROP TABLE "discount";
