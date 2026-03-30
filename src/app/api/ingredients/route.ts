import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.ingredients);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, unit, category } = body;

  if (!name || !unit || !category) {
    return NextResponse.json(
      { error: "name, unit and category are required" },
      { status: 400 }
    );
  }

  const db = await readDb();
  const ingredient = { id: randomUUID(), name, unit, category };
  db.ingredients.push(ingredient);
  await writeDb(db);

  return NextResponse.json(ingredient, { status: 201 });
}
