import type { Plugin } from "vite";
import { jsonHandler } from "./handlers/jsonHandler";
import { pagingHandler } from "./handlers/pagingHandler";

export function mockApi(): Plugin {
  return {
    name: "mock-api",

    configureServer(server) {
      // 페이징 API
      server.middlewares.use(
        "/api/users/paging",
        pagingHandler("users-paging.json"),
      );

      // 일반 API
      const mockRoutes = {
        "/api/users": "users.json",
        "/api/createUser": "createUser.json",
        "/api/departments": "departments.json",
      };

      Object.entries(mockRoutes).forEach(([url, fileName]) => {
        server.middlewares.use(url, jsonHandler(fileName));
      });
    },
  };
}
