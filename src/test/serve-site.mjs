// Serves dist/ with the same addresses as the public site: /best opens
// best.html, and an unknown address gets the "not found" page.
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve } from "node:path";

const root = resolve(import.meta.dirname, "../../dist");
const port = Number(process.argv[2] ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".woff2": "font/woff2",
};

const isFile = (path) => existsSync(path) && statSync(path).isFile();

createServer((request, response) => {
  const { pathname } = new URL(request.url, "http://site");
  const path = normalize(pathname === "/" ? "/index.html" : decodeURIComponent(pathname));
  const found = [path, `${path}.html`].map((name) => join(root, name)).find(isFile);
  const file = found ?? join(root, "404.html");
  response.writeHead(found ? 200 : 404, {
    "content-type": types[extname(file)] ?? "application/octet-stream",
  });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1");
