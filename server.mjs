import { createServer } from "node:http";

process.env.ASTRO_NODE_AUTOSTART = "disabled";
const { handler } = await import("./dist/server/entry.mjs");

const host = process.env.HOST ?? "localhost";
const port = Number(process.env.PORT ?? 4321);

const securityHeaders = new Map([
  ["Content-Security-Policy", "default-src 'none'; frame-ancestors 'none'"],
  ["Cross-Origin-Opener-Policy", "same-origin"],
  ["Permissions-Policy", "camera=(), geolocation=(), microphone=(), payment=(), usb=()"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Strict-Transport-Security", "max-age=31536000"],
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
]);

const server = createServer((request, response) => {
  response.setHeaders(securityHeaders);
  handler(request, response);
});

server.listen(port, host, () => console.info(`Server listening on http://${host}:${port}`));

process.once("SIGTERM", () => server.close());
