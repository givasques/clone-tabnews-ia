import { test, expect } from "vitest";

const baseUrl = "http://localhost:3001";

test("GET / retorna 200 e mostra a página em construção", async () => {
  const response = await fetch(baseUrl);
  expect(response.status).toBe(200);

  const html = await response.text();
  expect(html).toContain("em construção");
});

test("GET em endereço inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/pagina-que-nao-existe`);
  expect(response.status).toBe(404);
});
