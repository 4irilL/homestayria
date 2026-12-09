
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-gray-900">
        HOMESTAY ASTANA RIA D’RAJA
      </h1>

      <p className="mt-3 text-gray-600">
        Homestay Receipt Management System
      </p>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row">
        <Link
          href="/receipt"
          className="rounded-lg bg-blue-600 px-6 py-3 text-center text-white hover:bg-blue-700"
        >
          Create Receipt
        </Link>

        <Link
          href="/receipts"
          className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-center text-gray-800 hover:bg-gray-100"
        >
          Receipt History
        </Link>
      </div>
    </main>
  );
}
