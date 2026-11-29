import { toUrl } from "./url.ts";

function eq(a: string, b: string) {
  if (a !== b) throw new Error(`${a} !== ${b}`);
}

Deno.test("adds https", () => eq(toUrl("deno.com"), "https://deno.com/"));
Deno.test("local uses http", () =>
  eq(toUrl("localhost:3000/a"), "http://localhost:3000/a"));
Deno.test("keeps scheme", () =>
  eq(toUrl("http://a.io/?q=1"), "http://a.io/?q=1"));
Deno.test("rejects other schemes", () => {
  let threw = false;
  try {
    toUrl("ftp://a.io");
  } catch {
    threw = true;
  }
  if (!threw) throw new Error("expected throw");
});
