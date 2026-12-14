import { Outlet, useNavigate } from "react-router";

import { MainLayout as CommonMainLayout } from "@kosme/common/components";

import { useAuthStore } from "@/stores/authStore";

export default function MainLayout() {
  const navigate = useNavigate();

  const logout = useAuthStore((state) => state.logout);

  /** 로그아웃 */
  const handleLogout = () => {
    logout();
    window.location.replace(`${import.meta.env.VITE_MAIN_URL}/login`);
  };

  const goUrl = (menu) => {
    if (menu && menu.PAGE_URL) {
      if (menu.PAGE_URL.includes("/sample")) {
        navigate(menu.PAGE_URL);
      }
    }
  };

  return (
    <CommonMainLayout
      userId="test-user"
      onLogout={handleLogout}
      onNavigate={(menu) => goUrl(menu)}
      onQuickMenuClick={(key: string) => console.log(key)}
    >
      <Outlet />
    </CommonMainLayout>
  );
}
