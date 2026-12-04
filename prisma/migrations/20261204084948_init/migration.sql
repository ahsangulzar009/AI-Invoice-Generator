/*
  Warnings:

  - You are about to drop the column `logoDataUrl` on the `Invoice` table. All the data in the column will be lost.
  - You are about to drop the column `signatureDataUrl` on the `Invoice` table. All the data in the column will be lost.
  - You are about to drop the column `stampDataUrl` on the `Invoice` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Invoice" DROP COLUMN "logoDataUrl",
DROP COLUMN "signatureDataUrl",
DROP COLUMN "stampDataUrl",
ADD COLUMN     "logoUrl" TEXT,
ADD COLUMN     "signatureUrl" TEXT,
ADD COLUMN     "stampUrl" TEXT;
