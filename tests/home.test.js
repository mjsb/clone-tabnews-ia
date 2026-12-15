import { expect, inject, test } from "vitest";

test('home returns 200 and shows "Em construção"', async () => {
  const baseUrl = inject("baseUrl");
  const response = await fetch(baseUrl);
  const html = await response.text();

  expect(response.status).toBe(200);
  expect(html).toContain("Em construção");
});

test("unknown route returns 404", async () => {
  const baseUrl = inject("baseUrl");
  const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);

  expect(response.status).toBe(404);
});
