import { toUrl } from "./url.ts";

const USAGE = "Usage: webt <url>\nExample: webt deno.com";

function fail(message: string): never {
  console.error(message);
  Deno.exit(1);
}

const [input] = Deno.args;
if (input === "-h" || input === "--help") {
  console.log(USAGE);
  Deno.exit(0);
}
if (!input) fail(USAGE);

let url: string;
try {
  url = toUrl(input);
} catch {
  fail(`webt: invalid URL: ${input}\n${USAGE}`);
}

// The first BrowserWindow adopts the startup window, which ignores
// constructor options, so title and size are set with methods.
const win = new Deno.BrowserWindow();
win.setTitle(`webt - ${new URL(url).host}`);
win.setSize(1200, 800);
win.addEventListener("close", () => Deno.exit(0));
win.navigate(url);
