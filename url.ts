/** Turn what was typed in the terminal into a full http(s) URL. */
export function toUrl(input: string): string {
  const text = input.trim();
  const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(text);
  // Local dev servers rarely have TLS, so they default to http.
  const isLocal = /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])([:/?#]|$)/i
    .test(text);
  const url = new URL(
    hasScheme ? text : `${isLocal ? "http" : "https"}://${text}`,
  );
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new TypeError(`unsupported protocol: ${url.protocol}`);
  }
  return url.href;
}
