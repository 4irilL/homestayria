
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./receipts.css";

type Receipt = {
  id: number;
  receiptNo: number;
  receiptDate: string;
  nama: string;
  pakej: string;
  tarikh: string;
  penginapan: string;
  jumlah: string;
  bayaran: string;
  createdAt: string;
};

export default function ReceiptsPage() {
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReceipts() {
      try {
        const response = await fetch("/api/receipts", {
          cache: "no-store",
        });

        if (!response.ok) {
          throw new Error("Unable to load receipts.");
        }

        const data = await response.json();
        setReceipts(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong."
        );
      } finally {
        setLoading(false);
      }
    }

    fetchReceipts();
  }, []);

  return (
    <main className="receipts-page">
      <div className="receipts-header">
        <div>
          <h1>Receipt History</h1>
          <p>View all your saved homestay receipts.</p>
        </div>

        <Link href="/receipt" className="new-receipt-btn">
          + Create Receipt
        </Link>
      </div>

      {loading && (
        <p className="receipts-status">Loading receipts...</p>
      )}

      {error && (
        <p className="receipts-error">{error}</p>
      )}

      {!loading && !error && receipts.length === 0 && (
        <div className="empty-receipts">
          <h2>No receipts found</h2>
          <p>Your saved receipts will appear here.</p>
          <Link href="/receipt">Create your first receipt</Link>
        </div>
      )}

      <div className="receipts-list">
        {receipts.map((receipt) => (
          <article className="saved-receipt" key={receipt.id}>
            <div className="saved-receipt-top">
              <span>OFFICIAL RECEIPT</span>
              <span>NO. {receipt.receiptNo}</span>
            </div>

            <div className="saved-receipt-title">
              <h2>HOMESTAY ASTANA RIA D&apos;RAJA</h2>
              <p>OFFICIAL PAYMENT RECEIPT</p>
            </div>

            <div className="saved-receipt-meta">
              <p>
                <strong>Receipt No.:</strong> {receipt.receiptNo}
              </p>
              <p>
                <strong>Date:</strong> {receipt.receiptDate}
              </p>
            </div>

            <div className="saved-receipt-divider" />

            <div className="saved-receipt-details">
              <p>
                <strong>Nama:</strong>
                <span>{receipt.nama}</span>
              </p>

              <p>
                <strong>Pakej:</strong>
                <span>{receipt.pakej}</span>
              </p>

              <p>
                <strong>Tarikh:</strong>
                <span>{receipt.tarikh}</span>
              </p>

              <p>
                <strong>Penginapan:</strong>
                <span>{receipt.penginapan}</span>
              </p>

              <p>
                <strong>Jumlah:</strong>
                <span>{receipt.jumlah}</span>
              </p>

              <p>
                <strong>Bayaran:</strong>
                <span>{receipt.bayaran}</span>
              </p>
            </div>

            <div className="saved-receipt-divider" />

            <div className="saved-receipt-footer">
              <p>Terima kasih atas tempahan anda.</p>
              <p>Disimpan pada: {new Date(receipt.createdAt).toLocaleString("en-MY")}</p>
            </div>

            <div className="saved-receipt-actions">
              <button
                type="button"
                onClick={() => window.print()}
              >
                Print Receipt
              </button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
