import { api } from "@/api";
import type { DataList } from "@kosme/common";
import type { ApiResponse } from "@kosme/common/api";

export type Sample1 = {
  id: number;
  title: string;
  file: string;
  requester: string;
  regDate: string;
  due?: string;
  description?: string;
  receiver: string;
  handler: string;
  count: number;
  kind: string;
  status: string;
  category: string;
  work: string;
};

export const sampleApi = {
  getList1: (params?: object) =>
    api.get<ApiResponse<Sample1[]>>("/sample1", { params }),

  getList2: (params?: object) =>
    api.get<ApiResponse<DataList>>("/sample2", { params }),

  getList3: (params?: object) =>
    api.get<ApiResponse<DataList>>("/sample3", { params }),
};
