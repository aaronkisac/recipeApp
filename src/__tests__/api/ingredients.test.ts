/** @jest-environment node */

jest.mock("server-only", () => ({}));
jest.mock("@/lib/db", () => ({
  readDb: jest.fn(),
  writeDb: jest.fn().mockResolvedValue(undefined),
}));

import { GET, POST } from "@/app/api/ingredients/route";
import { DELETE } from "@/app/api/ingredients/[id]/route";
import { readDb, writeDb } from "@/lib/db";
import type { Db } from "@/lib/types";

const mockReadDb = readDb as jest.Mock;
const mockWriteDb = writeDb as jest.Mock;

const seedDb: Db = {
  ingredients: [
    { id: "i1", name: "Flour", unit: "cups", category: "Baking" },
    { id: "i2", name: "Butter", unit: "tbsp", category: "Dairy" },
  ],
  recipes: [],
};

beforeEach(() => {
  mockReadDb.mockResolvedValue(structuredClone(seedDb));
  mockWriteDb.mockClear();
  mockWriteDb.mockResolvedValue(undefined);
});

describe("GET /api/ingredients", () => {
  it("returns the ingredients list", async () => {
    const res = await GET();
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data).toHaveLength(2);
    expect(data[0].name).toBe("Flour");
  });
});

describe("POST /api/ingredients", () => {
  it("creates and returns a new ingredient", async () => {
    const req = new Request("http://localhost/api/ingredients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Sugar", unit: "cups", category: "Baking" }),
    });
    const res = await POST(req);
    const data = await res.json();
    expect(res.status).toBe(201);
    expect(data.name).toBe("Sugar");
    expect(data.id).toBeDefined();
    expect(mockWriteDb).toHaveBeenCalled();
  });

  it("returns 400 when required fields are missing", async () => {
    const req = new Request("http://localhost/api/ingredients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Sugar" }), // missing unit and category
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    expect(mockWriteDb).not.toHaveBeenCalled();
  });
});

describe("DELETE /api/ingredients/[id]", () => {
  it("deletes the ingredient and returns 204", async () => {
    const req = new Request("http://localhost/api/ingredients/i1", {
      method: "DELETE",
    });
    const res = await DELETE(req, { params: Promise.resolve({ id: "i1" }) });
    expect(res.status).toBe(204);
    expect(mockWriteDb).toHaveBeenCalled();
    const savedDb: Db = mockWriteDb.mock.calls[0][0];
    expect(savedDb.ingredients.find((i) => i.id === "i1")).toBeUndefined();
  });

  it("returns 404 when ingredient is not found", async () => {
    const req = new Request("http://localhost/api/ingredients/nonexistent", {
      method: "DELETE",
    });
    const res = await DELETE(req, {
      params: Promise.resolve({ id: "nonexistent" }),
    });
    expect(res.status).toBe(404);
    expect(mockWriteDb).not.toHaveBeenCalled();
  });
});
