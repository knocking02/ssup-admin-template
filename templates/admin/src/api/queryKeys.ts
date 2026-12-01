export const queryKeys = {
  users: {
    all: ["users"] as const,
    list: (params?: object) => ["users", "list", params] as const,
    listPaging: (params?: object) => ["users", "list-paging", params] as const,
    detail: (id: number) => ["users", "detail", id] as const,
  },
};
