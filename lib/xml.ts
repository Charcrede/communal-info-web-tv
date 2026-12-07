export function xml(value: string) {
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g, "")
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function xmlResponse(body: string, type = "application/xml") {
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n' + body, {
    headers: { "Content-Type": type + "; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=60" },
  });
}

export function xmlUnavailable() {
  return new Response("Flux temporairement indisponible.", {
    status: 503,
    headers: { "Cache-Control": "no-store", "Retry-After": "60" },
  });
}
