import { CommonGrid } from "@kosme/common/components";
import type { CommonColDef } from "@kosme/common/components";
import { usersApi } from "@/api/services/usersApi";
import { queryKeys } from "@/api/queryKeys";
import { useState } from "react";
import { Button, Input, Space, Tag } from "@kosme/common/components";
import { useServerPagination } from "@kosme/common/hooks";

interface User {
  id: number;
  name: string;
  department: string;
  status?: "ACTIVE" | "INACTIVE";
  createdAt?: string;
  salary?: number;
}

const columnDefs: CommonColDef<User>[] = [
  {
    field: "id",
    headerName: "ID",
    width: 100,
    flex: 0,
    sort: "asc", // 최초 조회 시 내림차순
    cellRenderer: (params: { data?: User }) => {
      return `ID-${params.data?.id}`;
    },
  },
  {
    field: "name",
    headerName: "이름",
    sortable: true,
  },
  {
    field: "department",
    headerName: "부서",
    sortable: false, // 정렬 비활성화
  },
  {
    field: "salary",
    headerName: "급여",
    width: 150,
    flex: 0,
    dataType: "number",
    cellStyle: (params) => {
      const salary = Number(params.value);

      if (salary >= 5000000) {
        return {
          color: "#cf1322",
          backgroundColor: "#fff1f0",
          fontWeight: "bold",
          textAlign: "right",
        };
      }

      return {
        color: "",
        backgroundColor: "",
        fontWeight: "",
        textAlign: "right",
      };
    },
  },
  {
    field: "status",
    headerName: "상태",
    width: 120,
    flex: 0,
    sortable: false,
    cellRenderer: (params: { data?: User }) => {
      const status = params.data?.status;

      if (!status) return "-";

      return (
        <Tag color={status === "ACTIVE" ? "green" : "red"}>
          {status === "ACTIVE" ? "사용" : "미사용"}
        </Tag>
      );
    },
  },
  {
    field: "createdAt",
    headerName: "등록일",
    width: 150,
    flex: 0,
    dataType: "date(w)",
  },
  {
    colId: "action",
    headerName: "관리",
    width: 120,
    flex: 0,
    sortable: false,
    cellRendererParams: {
      suppressMouseEventHandling: () => true,
    },
    cellRenderer: (params: { data?: User }) => {
      if (!params.data) return null;

      return (
        <Button
          type="primary"
          size="small"
          onClick={() => {
            console.log("상세 버튼 클릭:", params.data);
          }}
        >
          상세
        </Button>
      );
    },
  },
];

export default function GridTest() {
  const [keyword, setKeyword] = useState("");
  const [searchKeyword, setSearchKeyword] = useState("");

  const pagination = useServerPagination<User>({
    queryKey: [queryKeys.users.listPaging(), searchKeyword],
    queryFn: async (page, pageSize) => {
      const response = await usersApi.getUsersPagingList(
        page,
        pageSize,
        keyword,
      );
      return response.data;
    },
  });

  const handleSearch = () => {
    setSearchKeyword(keyword);
    pagination.resetPage();
  };

  return (
    <>
      <Space style={{ marginBottom: 16 }}>
        <Input
          placeholder="이름 검색"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          onPressEnter={handleSearch}
        />
        <Button type="primary" onClick={handleSearch}>
          검색
        </Button>
      </Space>
      <CommonGrid<User>
        rowData={pagination.rowData}
        columnDefs={columnDefs}
        height={471}
        loading={pagination.loading}
        showRowNumber={true}
        pagination
        currentPage={pagination.currentPage}
        pageSize={pagination.pageSize}
        totalCount={pagination.totalCount}
        onPageChange={pagination.onPageChange}
        onRowClick={(row) => {
          console.log("클릭한 행:", row);
        }}
        onRowDoubleClick={(row) => {
          console.log("더블클릭한 행:", row);
        }}
        onSelectionChange={(rows) => {
          console.log("선택된 행 목록:", rows);
        }}
      />
    </>
  );
}
