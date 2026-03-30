import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";
import { randomUUID } from "crypto";

export async function GET() {
  const db = await readDb();
  return NextResponse.json(db.recipes);
}

export async function POST(request: Request) {
  const body = await request.json();
  const { name, ingredients } = body;

  if (!name || !ingredients?.length) {
    return NextResponse.json(
      { error: "name and ingredients are required" },
      { status: 400 }
    );
  }

  const db = await readDb();
  const recipe = { id: randomUUID(), name, ingredients };
  db.recipes.push(recipe);
  await writeDb(db);

  return NextResponse.json(recipe, { status: 201 });
}
