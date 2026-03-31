/** @jest-environment node */

jest.mock("server-only", () => ({}));
jest.mock("@/lib/db", () => ({
  readDb: jest.fn(),
  writeDb: jest.fn().mockResolvedValue(undefined),
}));

import { GET, POST } from "@/app/api/recipes/route";
import { DELETE } from "@/app/api/recipes/[id]/route";
import { readDb, writeDb } from "@/lib/db";
import type { Db } from "@/lib/types";

const mockReadDb = readDb as jest.Mock;
const mockWriteDb = writeDb as jest.Mock;

const seedDb: Db = {
  ingredients: [
    { id: "i1", name: "Flour", unit: "cups", category: "Baking" },
  ],
  recipes: [
    {
      id: "r1",
      name: "Pancakes",
      ingredients: [{ ingredientId: "i1", quantity: 2 }],
    },
  ],
};

beforeEach(() => {
  mockReadDb.mockResolvedValue(structuredClone(seedDb));
  mockWriteDb.mockClear();
  mockWriteDb.mockResolvedValue(undefined);
});

describe("GET /api/recipes", () => {
  it("returns the recipes list", async () => {
    const res = await GET();
    const data = await res.json();
    expect(res.status).toBe(200);
    expect(data).toHaveLength(1);
    expect(data[0].name).toBe("Pancakes");
  });
});

describe("POST /api/recipes", () => {
  it("creates and returns a new recipe", async () => {
    const req = new Request("http://localhost/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Toast",
        ingredients: [{ ingredientId: "i1", quantity: 1 }],
      }),
    });
    const res = await POST(req);
    const data = await res.json();
    expect(res.status).toBe(201);
    expect(data.name).toBe("Toast");
    expect(data.id).toBeDefined();
    expect(mockWriteDb).toHaveBeenCalled();
  });

  it("returns 400 when name or ingredients are missing", async () => {
    const req = new Request("http://localhost/api/recipes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Toast" }), // missing ingredients
    });
    const res = await POST(req);
    expect(res.status).toBe(400);
    expect(mockWriteDb).not.toHaveBeenCalled();
  });
});

describe("DELETE /api/recipes/[id]", () => {
  it("deletes the recipe and returns 204", async () => {
    const req = new Request("http://localhost/api/recipes/r1", {
      method: "DELETE",
    });
    const res = await DELETE(req, { params: Promise.resolve({ id: "r1" }) });
    expect(res.status).toBe(204);
    expect(mockWriteDb).toHaveBeenCalled();
    const savedDb: Db = mockWriteDb.mock.calls[0][0];
    expect(savedDb.recipes.find((r) => r.id === "r1")).toBeUndefined();
  });

  it("returns 404 when recipe is not found", async () => {
    const req = new Request("http://localhost/api/recipes/nonexistent", {
      method: "DELETE",
    });
    const res = await DELETE(req, {
      params: Promise.resolve({ id: "nonexistent" }),
    });
    expect(res.status).toBe(404);
    expect(mockWriteDb).not.toHaveBeenCalled();
  });
});
