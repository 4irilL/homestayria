import { NextResponse } from "next/server";
import prisma from "../../../lib/prisma";

// GET
export async function GET() {
  try {
    const receipts = await prisma.receipt.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return NextResponse.json(receipts);
  } catch (error) {
    console.error("Fetch receipts error:", error);

    return NextResponse.json(
      { message: "Failed to retrieve receipts." },
      { status: 500 }
    );
  }
}

// POST
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const fields = [
      "nama",
      "pakej",
      "tarikh",
      "penginapan",
      "jumlah",
      "bayaran",
    ] as const;

    // Validate all receipt fields
    for (const field of fields) {
      if (
        typeof body[field] !== "string" ||
        !body[field].trim()
      ) {
        return NextResponse.json(
          { message: `Please enter a valid ${field}.` },
          { status: 400 }
        );
      }
    }

    // Get the latest receipt number
    const lastReceipt = await prisma.receipt.findFirst({
      orderBy: {
        receiptNo: "desc",
      },
    });

    const nextReceiptNo = lastReceipt
      ? lastReceipt.receiptNo + 1
      : 276;

    // Create receipt
    const receipt = await prisma.receipt.create({
      data: {
        receiptNo: nextReceiptNo,
        receiptDate: new Date().toLocaleDateString("en-GB", {
          timeZone: "Asia/Kuala_Lumpur",
        }),
        nama: body.nama.trim(),
        pakej: body.pakej.trim(),
        tarikh: body.tarikh.trim(),
        penginapan: body.penginapan.trim(),
        jumlah: body.jumlah.trim(),
        bayaran: body.bayaran.trim(),
      },
    });

    return NextResponse.json(
      {
        message: "Receipt saved successfully!",
        receipt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Save receipt error:", error);

    return NextResponse.json(
      { message: "Failed to save receipt." },
      { status: 500 }
    );
  }
}