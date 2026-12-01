import { Outlet } from "react-router";

import { MainLayout as CommonMainLayout } from "@kosme/common/components";

import { useAuthStore } from "@/stores/authStore";

export default function MainLayout() {
  const logout = useAuthStore((state) => state.logout);

  /** 로그아웃 */
  const handleLogout = () => {
    logout();
    window.location.replace(`${import.meta.env.VITE_MAIN_URL}/login`);
  };

  return (
    <CommonMainLayout
      userId="test-user"
      onLogout={handleLogout}
      onQuickMenuClick={(key: string) => console.log(key)}
    >
      <Outlet />
    </CommonMainLayout>
  );
}
