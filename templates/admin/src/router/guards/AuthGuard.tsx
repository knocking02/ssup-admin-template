import { useEffect } from "react";
import { Outlet } from "react-router";

import { useAuthStore } from "@/stores/authStore";

export default function AuthGuard() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // 개발 환경에서만 인증 검사 생략
  const skipAuth =
    import.meta.env.DEV && import.meta.env.VITE_AUTH_ENABLED === "false";

  const canAccess = skipAuth || isAuthenticated;

  useEffect(() => {
    if (!canAccess) {
      window.location.replace(`${import.meta.env.VITE_MAIN_URL}/login`);
    }
  }, [canAccess]);

  if (!canAccess) {
    return null;
  }

  return <Outlet />;
}
