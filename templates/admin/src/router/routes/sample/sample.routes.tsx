import GridTest from "@/pages/sample/GridTest";
import { lazy, Suspense } from "react";
import type { RouteObject } from "react-router";

const SamplePage = lazy(() => import("@/pages/sample/SamplePage"));

export const sampleRoutes: RouteObject[] = [
  {
    path: "sample",
    element: (
      <Suspense fallback={null}>
        <SamplePage />
      </Suspense>
    ),
  },
  {
    path: "sample2",
    element: (
      <Suspense fallback={null}>
        <GridTest />
      </Suspense>
    ),
  },
];
