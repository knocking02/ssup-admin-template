import type { IncomingMessage, ServerResponse } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";

export function jsonHandler(fileName: string) {
  return async (_req: IncomingMessage, res: ServerResponse) => {
    try {
      const filePath = path.resolve(process.cwd(), "mocks/data", fileName);

      const json = await readFile(filePath, "utf-8");

      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.statusCode = 200;
      res.end(json);
    } catch (error) {
      console.error("Mock API Error:", error);

      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.statusCode = 500;
      res.end(
        JSON.stringify({
          success: false,
          code: "MOCK_ERROR",
          message: "Mock 데이터를 불러오지 못했습니다.",
          data: null,
        }),
      );
    }
  };
}
