/*
  Warnings:

  - Made the column `listId` on table `nyt_book` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "nyt_book" DROP CONSTRAINT "nyt_book_listId_fkey";

-- AlterTable
ALTER TABLE "nyt_book" ALTER COLUMN "listId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "nyt_book" ADD CONSTRAINT "nyt_book_listId_fkey" FOREIGN KEY ("listId") REFERENCES "nyt_book_list"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
