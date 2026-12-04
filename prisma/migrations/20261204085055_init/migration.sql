-- AlterTable
ALTER TABLE "Invoice" ALTER COLUMN "signatureName" DROP NOT NULL,
ALTER COLUMN "signatureName" DROP DEFAULT,
ALTER COLUMN "signatureTitle" DROP NOT NULL,
ALTER COLUMN "signatureTitle" DROP DEFAULT;
