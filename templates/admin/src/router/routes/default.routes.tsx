import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";

import DefaultLayout from "@/layouts/DefaultLayout";

const NotFoundPage = lazy(() => import("@/pages/error/NotFoundPage"));

export const defaultRoutes: RouteObject[] = [
  {
    element: <DefaultLayout />,
    children: [
      {
        path: "*",
        element: (
          <Suspense fallback={null}>
            <NotFoundPage />
          </Suspense>
        ),
      },
    ],
  },
];
