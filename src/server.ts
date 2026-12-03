import { createServer } from "node:http";

import { handle } from "./http.ts";
import { sampleBook } from "./sample.ts";

const port = Number(process.env.PORT ?? 8080);
const store = sampleBook(45);

createServer((req, res) => {
  const response = handle(store, { method: req.method ?? "GET", url: req.url ?? "/" });
  res.writeHead(response.status, response.headers);
  res.end(response.body);
}).listen(port, () => {
  console.log(`invoices-api listening on ${port}`);
});
