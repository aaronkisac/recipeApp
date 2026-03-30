import { NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/db";

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = await readDb();
  const index = db.ingredients.findIndex((i) => i.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Ingredient not found" }, { status: 404 });
  }

  db.ingredients.splice(index, 1);
  await writeDb(db);

  return new NextResponse(null, { status: 204 });
}
