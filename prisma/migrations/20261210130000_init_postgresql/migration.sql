-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "Receipt" (
    "id" SERIAL NOT NULL,
    "receiptNo" INTEGER NOT NULL,
    "receiptDate" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "pakej" TEXT NOT NULL,
    "tarikh" TEXT NOT NULL,
    "penginapan" TEXT NOT NULL,
    "jumlah" TEXT NOT NULL,
    "bayaran" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Receipt_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Receipt_receiptNo_key" ON "Receipt"("receiptNo");
