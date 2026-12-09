-- CreateTable
CREATE TABLE "Receipt" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "receiptNo" INTEGER NOT NULL,
    "receiptDate" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "pakej" TEXT NOT NULL,
    "tarikh" TEXT NOT NULL,
    "penginapan" TEXT NOT NULL,
    "jumlah" TEXT NOT NULL,
    "bayaran" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateIndex
CREATE UNIQUE INDEX "Receipt_receiptNo_key" ON "Receipt"("receiptNo");
