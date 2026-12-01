import type { ApiResponse } from "@kosme/common/api";
import { api } from "../api";
import type { User } from "../types/user";

export const userService = {
  getUsers: async (): Promise<User[]> => {
    const response = await api.get<ApiResponse<User[]>>("/users");
    return response.data;
  },
};
