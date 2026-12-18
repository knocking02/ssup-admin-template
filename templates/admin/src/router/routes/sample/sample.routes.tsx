import { lazy } from "react";
import type { RouteObject } from "react-router";

const SamplePage = lazy(() => import("@/pages/sample/page01/SamplePage"));
const SamplePage02 = lazy(() => import("@/pages/sample/page02/SamplePage02"));
const SamplePageDetail02 = lazy(
  () => import("@/pages/sample/page02/SamplePageDetail02"),
);
const SamplePage03 = lazy(() => import("@/pages/sample/page03/SamplePage03"));
const SamplePage04 = lazy(() => import("@/pages/sample/page04/SamplePage04"));
const SamplePage05 = lazy(() => import("@/pages/sample/page05/SamplePage05"));

export const sampleRoutes: RouteObject[] = [
  {
    path: "sample",
    children: [
      {
        path: "page01",
        element: <SamplePage />,
      },
      {
        path: "page02",
        children: [
          {
            index: true,
            element: <SamplePage02 />,
          },
          {
            path: "detail",
            element: <SamplePageDetail02 />,
          },
        ],
      },
      {
        path: "page03",
        element: <SamplePage03 />,
      },
      {
        path: "page04",
        element: <SamplePage04 />,
      },
      {
        path: "page05",
        element: <SamplePage05 />,
      },
    ],
  },
];
