/*
  Warnings:

  - Made the column `discount` on table `book` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "book" ALTER COLUMN "discount" SET NOT NULL;
