import { queryKeys } from "@/api/queryKeys";
import { sampleApi } from "@/api/services/sampleApi";
import type { DataRow } from "@kosme/common";
import {
  CommonGrid,
  CommonSearchForm,
  Form,
  Input,
  Select,
  type CommonColDef,
} from "@kosme/common/components";
import { useApiQuery } from "@kosme/common/hooks";
import { useMemo, useState } from "react";
import { useNavigate } from "react-router";

type SearchValues = {
  work: string;
  processStep: string;
  managementNo: string;
  companyName: string;
  status: string;
};

const defaults: SearchValues = {
  work: "",
  processStep: "",
  managementNo: "",
  companyName: "",
  status: "",
};

interface PendingProps {
  title: string;
}

export default function Pending({ title }: PendingProps) {
  const navigagte = useNavigate();
  const [searchParams, setSearchParams] = useState<SearchValues>(defaults);

  const { data, isLoading } = useApiQuery({
    queryKey: queryKeys.sample.list2(searchParams),
    queryFn: () => sampleApi.getList2(searchParams),
  });

  /***** Sample  Data 만들기 start *****/
  const rowData = useMemo(() => {
    const rows = data?.data ?? [];

    switch (title) {
      case "처리대기":
        return rows.slice(0, 13);

      case "준법 모니터링":
        return rows.slice(13, 17);

      case "기일알림":
        return rows.slice(17, 18);

      default:
        return rows;
    }
  }, [data, title]);
  /***** Sample  Data 만들기 end *****/

  const columnDefs: CommonColDef<DataRow>[] = [
    {
      field: "work",
      headerName: "업무",
      width: 120,
    },
    {
      field: "companyName",
      headerName: "업체명",
      width: 170,
    },
    {
      field: "managementNo",
      headerName: "관리번호",
      width: 120,
    },
    {
      field: "processStep",
      headerName: "처리단계",
      width: 170,
    },
    {
      field: "description",
      headerName: "설명",
      cellStyle: { textAlign: "left" },
    },
    {
      field: "status",
      headerName: "처리여부",
      width: 100,
    },
    {
      field: "scheduledDate",
      headerName: "출납예정일",
      width: 100,
    },
    {
      field: "processNo",
      headerName: "프로세스번호",
      width: 100,
    },
    {
      field: "startDate",
      headerName: "처리기산일",
      width: 100,
    },
    {
      field: "dueDate",
      headerName: "처리기한",
      width: 100,
    },
  ];

  const handleSearch = (values: SearchValues) => {
    setSearchParams(values);
  };

  const onDetail = (row) => {
    navigagte("/sample/page02/detail");
  };

  return (
    <div>
      <CommonSearchForm
        title={title}
        initialValues={defaults}
        onSearch={handleSearch}
      >
        <Form.Item name="work" label="업무">
          <Select code="A0005" isAll></Select>
        </Form.Item>
        <Form.Item name="processStep" label="처리단계">
          <Select code="A0006" isAll></Select>
        </Form.Item>
        <Form.Item name="status" label="처리여부">
          <Select code="A0007" isAll></Select>
        </Form.Item>
        <Form.Item name="managementNo" label="관리번호">
          <Input></Input>
        </Form.Item>
        <Form.Item name="companyName" label="기업명">
          <Input></Input>
        </Form.Item>
      </CommonSearchForm>

      <div style={{ marginTop: 10 }}>
        <CommonGrid
          rowData={[...(rowData ?? [])]}
          columnDefs={columnDefs}
          loading={isLoading}
          showRowNumber={true}
          height={580}
          onRowClick={(row) => onDetail(row)}
        ></CommonGrid>
      </div>
    </div>
  );
}
