import index from "./src/index.html";

const dev = process.env.NODE_ENV !== "production";
const api = process.env.API_URL ?? "http://localhost:3001";

/** Development only: in Docker, OpenResty routes /api/* to the server (gateway/nginx.conf) */
async function proxy(req: Request) {
  const { pathname, search } = new URL(req.url);
  const headers = new Headers(req.headers);
  headers.delete("host");
  try {
    return await fetch(api + pathname + search, {
      method: req.method,
      headers,
      body: req.body,
      redirect: "manual",
      decompress: false,
    });
  } catch {
    return new Response("API server is unavailable", { status: 502 });
  }
}

const server = Bun.serve({
  hostname: process.env.WEB_HOST ?? "127.0.0.1",
  port: Number(process.env.WEB_PORT ?? 3000),
  routes: {
    "/api/*": dev ? proxy : new Response("Not found", { status: 404 }),
    "/*": index,
  },
  development: dev,
});

console.log("Web", server.url.href);
