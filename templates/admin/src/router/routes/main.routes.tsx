import { Navigate } from "react-router";
import type { RouteObject } from "react-router";

import MainLayout from "@/layouts/MainLayout";
import AuthGuard from "@/router/guards/AuthGuard";

import { workRoutes } from "./work.routes";
import Main from "@/pages/main/Main";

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
            element: <Navigate to="/main" replace></Navigate>,
          },
          {
            path: "main",
            element: <Main />,
          },

          ...workRoutes,
        ],
      },
    ],
  },
];
