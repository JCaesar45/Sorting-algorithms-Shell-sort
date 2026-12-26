import { createServer, type ServerResponse } from "node:http";
import { readFile, appendFile } from "node:fs/promises";

const page = new URL("../web/index.html", import.meta.url);
const store = new URL("./waitlist.txt", import.meta.url);
const port = Number(process.env.PORT ?? 3000);

function send(res: ServerResponse, status: number, body: string, type = "application/json"): void {
  res.writeHead(status, { "Content-Type": `${type}; charset=utf-8`, "X-Content-Type-Options": "nosniff" });
  res.end(body);
}

createServer(async (req, res) => {
  try {
    if (req.method === "GET" && req.url === "/") {
      return send(res, 200, await readFile(page, "utf8"), "text/html");
    }
    if (req.method === "POST" && req.url === "/api/waitlist") {
      let body = "";
      for await (const chunk of req) {
        body += chunk;
        if (body.length > 2048) return send(res, 413, '{"error":"too large"}');
      }
      const { email } = JSON.parse(body);
      if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return send(res, 400, '{"error":"invalid email"}');
      }
      await appendFile(store, email.toLowerCase() + "\n");
      return send(res, 201, '{"ok":true}');
    }
    send(res, 404, '{"error":"not found"}');
  } catch {
    send(res, 400, '{"error":"bad request"}');
  }
}).listen(port, () => console.log(`http://localhost:${port}`));
