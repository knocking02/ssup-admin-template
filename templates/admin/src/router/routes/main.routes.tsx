import { Navigate } from "react-router";
import type { RouteObject } from "react-router";

import MainLayout from "@/layouts/MainLayout";
import AuthGuard from "@/router/guards/AuthGuard";

import { sampleAllRoutes } from "./sample";

export const mainRoutes: RouteObject[] = [
  {
    element: <AuthGuard />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="/sample" replace />,
          },
          ...sampleAllRoutes,
        ],
      },
    ],
  },
];
