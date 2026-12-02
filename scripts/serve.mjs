import http from "node:http";
import path from "node:path";
import { stat, readFile } from "node:fs/promises";
const root = path.resolve("out");
const port = Number(process.env.PORT || 3000);
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
  ".png": "image/png",
  ".ttf": "font/ttf",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
  ".txt": "text/plain",
};
http
  .createServer(async (req, res) => {
    try {
      const url = new URL(req.url, "http://localhost");
      let file = path.resolve(root, "." + decodeURIComponent(url.pathname));
      if (!file.startsWith(root + path.sep) && file !== root) {
        res.writeHead(403).end();
        return;
      }
      try {
        const info = await stat(file);
        if (info.isDirectory()) file = path.join(file, "index.html");
        await stat(file);
      } catch {
        file = path.join(root, "404.html");
        res.statusCode = 404;
      }
      const body = await readFile(file);
      res.setHeader(
        "Content-Type",
        types[path.extname(file)] || "application/octet-stream",
      );
      res.end(body);
    } catch {
      res
        .writeHead(500)
        .end(
          "Build the site with npm run build before starting the static server.",
        );
    }
  })
  .listen(port, "0.0.0.0", () =>
    process.stdout.write(
      `Global Interior Concepts: http://localhost:${port}\n`,
    ),
  );
