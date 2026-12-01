import { api } from "@/api";
import type { ApiResponse, PagingResponse } from "@kosme/common/api";

// 사용자 정보
export interface User {
  id: number;
  name: string;
  department: string;
}

// 사용자 등록 요청
export interface CreateUserRequest {
  name: string;
  email: string;
}

// 업무별 API 정의
export const usersApi = {
  // 사용자 목록 조회
  getUsersList: () => api.get<ApiResponse<User[]>>("/users"),

  // 사용자 목록 조회(paging)
  getUsersPagingList: (page: number, pageSize: number, keyword = "") =>
    api.get<ApiResponse<PagingResponse<User>>>("/users/paging", {
      params: { page, pageSize, keyword },
    }),

  // 사용자 등록
  createUser: (data: CreateUserRequest) =>
    api.post<ApiResponse<User>>("/createUser", data),
};
