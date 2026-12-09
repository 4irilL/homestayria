"use client";

import { useState } from "react";
import Link from "next/link";
import "./receipt.css";

export default function ReceiptPage() {
  const [nama, setNama] = useState("SANIZAH BT SANIP");
  const [pakej, setPakej] = useState("6 Bilik 6 Bilik Air");
  const [tarikh, setTarikh] = useState("21 Nov 2027 - 22 Nov 2027");
  const [penginapan, setPenginapan] = useState("2H1M");
  const [jumlah, setJumlah] = useState("RM 350.00");
  const [bayaran, setBayaran] = useState("Deposit");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  
  const handleSave = async () => {
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/receipts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nama,
          pakej,
          tarikh,
          penginapan,
          jumlah,
          bayaran,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      setMessage(
        `Success! Receipt No. ${result.receipt.receiptNo} saved.`
      );
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };
  
  return (
    <main className="receipt-page">
      <div className="receipt-toolbar">
        <Link href="/receipts" className="history-btn">Receipt History</Link>
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}>
          {saving ? "Saving..." : "Save Receipt"}
        </button>

        <button
          type="button"
          onClick={() => window.print()}>
          Print Receipt
        </button>
      </div>

      {message && (
        <p className="save-message" role="status">
          {message}
        </p>
      )}

      <article className="receipt">
        <header className="receipt-header">
          <div className="business-info">
            <h1>HOMESTAY ASTANA RIA D’RAJA</h1>
            <p>Lot 16786, Jln Tuanku Antah, Jln Rahang Kecil,</p>
            <p>Kg Semarak, Seremban, Negeri Sembilan</p>
            <p className="phone">+60 10-325 7723</p>

            <div className="receipt-meta">
              <span>
                No.: <strong>276</strong>
              </span>
              <span>
                Tarikh: <strong>15 Okt 2026</strong>
              </span>
            </div>
          </div>

          <div className="brand-area">
            <div className="brand-logo">
              <span className="crown">♕</span>
              <span className="brand-name">ASTANA</span>
              <span className="brand-subtitle">RIA D’RAJA</span>
            </div>
            <div className="official-label">RESIT RASMI</div>
          </div>
        </header>

        <div className="receipt-divider" />

        {/* Booking */}
        <section className="booking-details">
          {/* Nama and Pakej */}
          <div className="detail-row">
            <label>Nama</label>
            <span className="colon">:</span>
            <input
              className="detail-input"
              type="text"
              value={nama}
              onChange={(e) => setNama(e.target.value)}/>

            <label className="second-label">Pakej</label>
            <span className="colon">:</span>
            <input
              className="detail-input"
              type="text"
              value={pakej}
              onChange={(e) => setPakej(e.target.value)}/>
          </div>

          {/* Tarikh and Penginapan */}
          <div className="detail-row">
            <label>Tarikh</label>
            <span className="colon">:</span>
            <input
              className="detail-input"
              type="text"
              value={tarikh}
              onChange={(e) => setTarikh(e.target.value)}/>

            <label className="second-label">Penginapan</label>
            <span className="colon">:</span>
            <input
              className="detail-input"
              type="text"
              value={penginapan}
              onChange={(e) => setPenginapan(e.target.value)}/>
          </div>

          {/* Jumlah and Bayaran */}
          <div className="detail-row">
            <label>Jumlah</label>
            <span className="colon">:</span>
            <input
              className="detail-input"
              type="text"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}/>

            <label className="second-label">Bayaran</label>
            <span className="colon">:</span>
            <input
              className="detail-input"
              type="text"
              value={bayaran}
              onChange={(e) => setBayaran(e.target.value)}/>
          </div>
        </section>

        {/* Terms and signature */}
        <section className="receipt-bottom">
          <div className="terms">
            <div className="attention-heading">
              <span className="attention-spacer" />
              <strong>PERHATIAN !</strong>
            </div>

            <ol>
              <li>
                Tahniah! Tempahan anda telah berjaya.
              </li>
              <li>
                Bayaran deposit mengesahkan tempahan anda untuk
                tarikh yang dipilih. Kami tidak akan menerima
                tempahan daripada bakal penyewa lain untuk tarikh
                yang telah kami khususkan untuk anda tersebut.
                Bayaran deposit <b>TIDAK AKAN DIKEMBALIKAN</b>{" "}
                sekiranya berlaku <b>PEMBATALAN.</b>
              </li>
              <li>
                Sebarang pertukaran tarikh penginapan adalah{" "}
                <b>TIDAK DIBENARKAN.</b>
              </li>
              <li>
                Sekiranya berlaku sebarang <b>KEROSAKAN</b>, kos
                ganti rugi akan ditolak dari wang deposit dan
                selebihnya akan akan dipulangkan semula.
              </li>
            </ol>
          </div>

          <div className="signature">
            <svg
              className="signature-drawing"
              viewBox="0 0 180 100"
              aria-label="Decorative signature"
              role="img"
            >
              <path
                d="M12 81 C27 56, 35 30, 48 13
                   C54 4, 48 34, 40 51
                   C34 65, 53 36, 64 29
                   C74 22, 61 49, 57 57
                   C53 66, 75 35, 86 34
                   C96 33, 79 57, 77 64
                   C75 72, 99 39, 106 45
                   C112 51, 91 66, 99 70
                   C109 75, 126 50, 132 45
                   C139 40, 119 67, 122 75
                   C126 84, 143 62, 151 54"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>

            <div className="signature-line" />
            <p className="signature-title">Tandatangan/Cop</p>
            <p className="computer-note">
              Resit ini adalah cetakan komputer.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}
