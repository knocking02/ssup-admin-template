import { useRoutes } from "react-router";

import { workRoutes } from "./routes/work.routes";

export interface KeepAlivePageProps {
  path: string;
}

/**
 * 메뉴별 업무 화면 렌더링
 *
 * - 메뉴별 저장된 URL을 기준으로 화면 렌더링
 * - 화면 상태 유지는 common의 KeepAliveOutlet에서 관리
 * - 마지막 URL은 MainLayout에서 관리
 */
export function KeepAlivePage({ path }: KeepAlivePageProps) {
  return useRoutes(workRoutes, path);
}
