export const queryKeys = {
  users: {
    all: ["users"] as const,
    list: (params?: object) => ["users", "list", params] as const,
    listPaging: (params?: object) => ["users", "list-paging", params] as const,
    detail: (id: number) => ["users", "detail", id] as const,
  },
  sample: {
    list1: (params?: object) => ["sample", "list1", params] as const,
    list2: (params?: object) => ["sample", "list2", params] as const,
    list3: (params?: object) => ["sample", "list3", params] as const,
  },
};
