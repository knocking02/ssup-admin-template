import type { IncomingMessage, ServerResponse } from "node:http";
import fs from "node:fs";
import path from "node:path";

export function pagingHandler(fileName: string) {
  return (req: IncomingMessage, res: ServerResponse) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    const keyword = url.searchParams.get("keyword")?.trim() ?? "";

    const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
    const pageSize = Math.max(
      1,
      Number(url.searchParams.get("pageSize")) || 10,
    );

    const filePath = path.resolve(process.cwd(), "mocks/data", fileName);

    const json = JSON.parse(fs.readFileSync(filePath, "utf-8"));

    const rows = json.data.rows.filter((row: { name: string }) =>
      row.name.includes(keyword),
    );
    const start = (page - 1) * pageSize;

    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(
      JSON.stringify({
        ...json,
        data: {
          rows: rows.slice(start, start + pageSize),
          totalCount: rows.length,
        },
      }),
    );
  };
}
