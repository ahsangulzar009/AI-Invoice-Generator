-- DropIndex
DROP INDEX "Invoice_userId_idx";

-- CreateIndex
CREATE INDEX "Invoice_userId_isDeleted_createdAt_idx" ON "Invoice"("userId", "isDeleted", "createdAt" DESC);
