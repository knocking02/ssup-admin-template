import {
  createApiClient,
  createApiMethods,
  createMenuApi,
} from "@kosme/common/api";

export const apiClient = createApiClient({
  baseURL: "/api",
  timeout: 30000,

  getAccessToken: () => null,

  onUnauthorized: () => {
    console.log("401 인증 오류");
  },
});

export const api = createApiMethods(apiClient);
// 공통 메뉴 API
export const menuApi = createMenuApi(api);
