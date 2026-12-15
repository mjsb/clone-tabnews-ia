import { expect, inject, test } from "vitest";

test("GET /api/v1/status returns current time and database info", async () => {
  const baseUrl = inject("baseUrl");
  const response = await fetch(`${baseUrl}/api/v1/status`);

  expect(response.status).toBe(200);

  const responseBody = await response.json();

  const parsedUpdatedAt = new Date(responseBody.updated_at).toISOString();
  expect(responseBody.updated_at).toEqual(parsedUpdatedAt);

  expect(responseBody.dependencies.database.version).toEqual("19.0");
  expect(responseBody.dependencies.database.max_connections).toEqual(100);
});

test("teste novo sem expect de propósito", async () => {
  const baseUrl = inject("baseUrl");
  await fetch(`${baseUrl}/api/v1/status`);
});
