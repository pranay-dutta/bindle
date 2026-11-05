-- AlterTable
ALTER TABLE "book" ADD COLUMN     "createdAt" TIMESTAMP(3),
ADD COLUMN     "publisher" TEXT,
ADD COLUMN     "updatedAt" TIMESTAMP(3);
