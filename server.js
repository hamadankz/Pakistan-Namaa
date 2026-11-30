// Local development server: serves the site from public/ and runs the same API Vercel runs.
// Start it with `npm run dev` (or Run and Debug -> "Start The Pakistan Naama" in VS Code).

const http = require("http");
const fs = require("fs");
const path = require("path");
const api = require("./api/content");

const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.join(__dirname, "public");
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".webp": "image/webp", ".svg": "image/svg+xml", ".ico": "image/x-icon", ".md": "text/plain; charset=utf-8",
};

http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname.startsWith("/api/content")) return api(req, res);

  let file = path.normalize(path.join(ROOT, decodeURIComponent(url.pathname)));
  if (!file.startsWith(ROOT)) { res.statusCode = 403; return res.end("Forbidden"); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
  if (!fs.existsSync(file) && fs.existsSync(file + ".html")) file += ".html";

  fs.readFile(file, (err, buf) => {
    if (err) { res.statusCode = 404; return res.end("Not found"); }
    res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
    res.setHeader("Cache-Control", "no-store");
    res.end(buf);
  });
}).listen(PORT, () => {
  console.log(`\n  The Pakistan Naama is running:`);
  console.log(`  Issue 01:  http://localhost:${PORT}`);
  console.log(`  Issue 02:  http://localhost:${PORT}/issue-02.html`);
  console.log(`  Newsroom:  http://localhost:${PORT}/admin   (password: ${process.env.ADMIN_PASSWORD ? "from ADMIN_PASSWORD" : "naama-local"})\n`);
});
