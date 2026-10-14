/*
  Warnings:

  - Added the required column `discountPercentage` to the `discount` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "discount" ADD COLUMN     "discountPercentage" INTEGER NOT NULL;
