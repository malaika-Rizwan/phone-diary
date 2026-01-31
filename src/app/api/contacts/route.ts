import { NextResponse } from "next/server";
import Contact from "@/models/Contact";
import { connectDB } from "@/lib/db";

/* ===================== GET CONTACTS (WITH SEARCH) ===================== */

export async function GET(req: Request) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const search = searchParams.get("search");

  const query: any = {};

  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { phone: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  const contacts = await Contact.find(query).sort({ createdAt: -1 });

  return NextResponse.json(contacts);
}

/* ===================== ADD CONTACT ===================== */

export async function POST(req: Request) {
  await connectDB();

  const body = await req.json();
  const contact = await Contact.create(body);

  return NextResponse.json(contact, { status: 201 });
}
