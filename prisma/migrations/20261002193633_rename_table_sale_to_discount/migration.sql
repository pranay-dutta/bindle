/*
  Warnings:

  - You are about to drop the `sale` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "sale" DROP CONSTRAINT "sale_bookId_fkey";

-- DropTable
DROP TABLE "sale";

-- CreateTable
CREATE TABLE "discount" (
    "id" TEXT NOT NULL,
    "bookId" TEXT NOT NULL,

    CONSTRAINT "discount_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "discount" ADD CONSTRAINT "discount_bookId_fkey" FOREIGN KEY ("bookId") REFERENCES "book"("id") ON DELETE CASCADE ON UPDATE CASCADE;
