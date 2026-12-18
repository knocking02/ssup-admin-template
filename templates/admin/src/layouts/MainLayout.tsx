import { Suspense, useState, useCallback } from "react";

import { Outlet, useNavigate, useLocation } from "react-router";

import { MainLayout as CommonMainLayout } from "@kosme/common/components";

import { useAuthStore } from "@/stores/authStore";
import { KeepAlivePage } from "@/router/KeepAlivePage";

interface WorkMenu {
  MENU_ID: string;
  PAGE_URL: string | null;
}

/** 메뉴 경로 확인 */
function isMenuPath(pathname: string, path: string) {
  return pathname === path || pathname.startsWith(`${path}/`);
}

export default function MainLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = useAuthStore((state) => state.logout);

  /** 현재 활성 메뉴 */
  const [activeMenu, setActiveMenu] = useState<WorkMenu | null>(null);

  /** 메뉴별 마지막 URL */
  const [tabLocations, setTabLocations] = useState<Record<string, string>>({});

  const currentUrl = location.pathname + location.search + location.hash;

  /** 로그아웃 */
  const handleLogout = () => {
    logout();

    window.location.replace(`${import.meta.env.VITE_MAIN_URL}/login`);
  };

  /** 업무 화면 이동 */
  const goUrl = (menu: WorkMenu | null) => {
    if (!menu) {
      navigate("/main");
      return;
    }

    const nextLocations = { ...tabLocations };

    // 현재 업무 화면의 마지막 URL 저장
    if (
      activeMenu?.PAGE_URL &&
      isMenuPath(location.pathname, activeMenu.PAGE_URL)
    ) {
      nextLocations[activeMenu.MENU_ID] = currentUrl;
    }

    setTabLocations(nextLocations);
    setActiveMenu(menu);

    // 모든 탭이 닫힌 경우
    if (!menu) {
      navigate("/");
      return;
    }

    // 저장된 URL 또는 최초 메뉴 URL로 이동
    navigate(nextLocations[menu.MENU_ID] ?? menu.PAGE_URL ?? "/");
  };

  /** 닫힌 탭의 URL 정보 제거 */
  const handleTabsChange = useCallback((tabs: WorkMenu[]) => {
    const keys = new Set(tabs.map((menu) => menu.MENU_ID));

    setTabLocations((old) => {
      const entries = Object.entries(old);

      const next = entries.filter(([key]) => keys.has(key));

      return entries.length === next.length ? old : Object.fromEntries(next);
    });
  }, []);

  return (
    <CommonMainLayout
      userId="test-user"
      onLogout={handleLogout}
      onNavigate={goUrl}
      onTabsChange={handleTabsChange}
      onQuickMenuClick={(key: string) => console.log(key)}
      onLogoClick={() => goUrl(null)}
      renderPage={(menu, active) => {
        if (!menu.PAGE_URL || menu.PAGE_URL === "/main") {
          return null;
        }

        const path =
          active && isMenuPath(location.pathname, menu.PAGE_URL)
            ? currentUrl
            : (tabLocations[menu.MENU_ID] ?? menu.PAGE_URL);

        return <KeepAlivePage path={path} />;
      }}
    >
      {location.pathname === "/main" && (
        <Suspense fallback={null}>
          <Outlet />
        </Suspense>
      )}
    </CommonMainLayout>
  );
}
