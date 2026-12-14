/*
  Warnings:

  - You are about to drop the column `destinationLatitude` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `destinationLongitude` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `endTripDate` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `originLatitude` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `originLongitude` on the `trips` table. All the data in the column will be lost.
  - You are about to drop the column `startTripDate` on the `trips` table. All the data in the column will be lost.
  - Added the required column `tripDate` to the `trips` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "trips" DROP COLUMN "destinationLatitude",
DROP COLUMN "destinationLongitude",
DROP COLUMN "endTripDate",
DROP COLUMN "originLatitude",
DROP COLUMN "originLongitude",
DROP COLUMN "startTripDate",
ADD COLUMN     "tripDate" TIMESTAMP(3) NOT NULL;
