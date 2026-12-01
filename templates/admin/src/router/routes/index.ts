import type { RouteObject } from "react-router";

import { defaultRoutes } from "./default.routes";
import { mainRoutes } from "./main.routes";

export const routes: RouteObject[] = [...defaultRoutes, ...mainRoutes];
