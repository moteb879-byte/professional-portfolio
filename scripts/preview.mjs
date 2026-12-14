// A static file server with the same mount path as the production export.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";

const port = Number(process.env.PORT || 3000);
const root = resolve("out");
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".txt": "text/plain",
  ".svg": "image/svg+xml",
  ".xml": "application/xml",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};
const missing = await readFile(resolve(root, "404.html"));
createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://localhost");
    const path = decodeURIComponent(url.pathname);
    if (path !== base && !path.startsWith(base + "/")) throw new Error();
    let file = resolve(root, "." + path.slice(base.length));
    if (file !== root && !file.startsWith(root + sep)) throw new Error();
    if ((await stat(file)).isDirectory()) {
      if (!path.endsWith("/")) {
        res.writeHead(308, { Location: url.pathname + "/" + url.search });
        return res.end();
      }
      file = resolve(file, "index.html");
    }
    const data = await readFile(file);
    res.writeHead(200, { "Content-Type": types[extname(file)] || "application/octet-stream" });
    res.end(data);
  } catch {
    res.writeHead(404, { "Content-Type": types[".html"] });
    res.end(missing);
  }
}).listen(port, "0.0.0.0", () => console.log(`Serving out/ at http://localhost:${port}${base}/`));
