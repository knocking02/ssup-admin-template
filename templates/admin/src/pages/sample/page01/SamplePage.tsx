import { queryKeys } from "@/api/queryKeys";
import { sampleApi, type Sample1 } from "@/api/services/sampleApi";
import {
  Button,
  CommonGrid,
  CommonSearchForm,
  DateRangePicker,
  FileTextOutlined,
  Form,
  Select,
  type CommonColDef,
} from "@kosme/common/components";

import { useState } from "react";
import { dayjs } from "@kosme/common/utils";
import { useApiQuery, useModal } from "@kosme/common/hooks";
import { SamplePageDetail } from "./components/SamplePageDetail";

type SearchValues = {
  kind: string;
  status: string;
  category: string;
  work: string;
  startDate: string | null;
  endDate: string | null;
};

const defaults: SearchValues = {
  kind: "01",
  status: "02",
  category: "",
  work: "",
  startDate: dayjs().startOf("month").format("YYYY-MM-DD"),
  endDate: dayjs().format("YYYY-MM-DD"),
};

export default function SamplePage() {
  const modal = useModal();

  const [searchParams, setSearchParams] = useState<SearchValues>(defaults);
  const [selectedRow, setSelectedRow] = useState<Sample1>();

  const { data, isLoading } = useApiQuery({
    queryKey: queryKeys.sample.list1(searchParams),
    queryFn: () => sampleApi.getList1(searchParams),
  });

  const handleSearch = (values: SearchValues) => {
    console.log("SearchValues >>> ", values);
    setSearchParams(values);
  };

  const handleOpen = async (row: Sample1 | undefined) => {
    if (!row) return;
    const result = await modal.open({
      title: "처리 내역",
      //component: SampleModal,
      component: SamplePageDetail,
      params: {
        row: row,
      },
      width: 1000,
      footer: false,
    });

    if (result.type === "ok") {
      console.log(result.data);
    }
  };

  const columnDefs: CommonColDef<Sample1>[] = [
    {
      field: "kind",
      headerName: "요청구분",
      width: 100,
    },
    {
      field: "status",
      headerName: "진행상태",
      width: 100,
    },
    {
      field: "title",
      headerName: "제목",
      cellStyle: { textAlign: "left" },
      cellRenderer: (params: { data?: Sample1 }) => {
        return `[${params.data?.category}] ${params.data?.title}`;
      },
    },
    {
      field: "file",
      headerName: "파일첨부",
      width: 100,
      cellRenderer: (params: { data?: Sample1 }) => {
        return params.data?.file !== "" ? <FileTextOutlined /> : "";
      },
    },
    {
      field: "receiver",
      headerName: "요청담당자",
      width: 100,
    },
    {
      field: "regDate",
      headerName: "요청일자",
      dataType: "date",
      width: 100,
    },
    {
      field: "receiver",
      headerName: "접수담당자",
      width: 100,
    },
    {
      field: "handler",
      headerName: "처리담당자",
      width: 100,
    },
    {
      field: "count",
      headerName: "처리완료건수",
      dataType: "number",
      width: 100,
    },
    {
      colId: "action",
      headerName: "관리",
      width: 180,
      cellRendererParams: {
        suppressMouseEventHandling: () => true,
      },
      cellRenderer: (params: { data?: Sample1 }) => {
        if (!params.data) return null;
        return (
          <div>
            <Button
              type="primary"
              size="small"
              onClick={() => handleOpen(params.data)}
            >
              상세 모달
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <section className="kosme-page">
      {/* 공통 검색폼 */}
      <CommonSearchForm<SearchValues>
        title="운영유지보수 처리내역"
        initialValues={defaults}
        onSearch={handleSearch}
      >
        <Form.Item name="kind" label="구분">
          <Select code="A0001" isAll></Select>
        </Form.Item>
        <Form.Item name="status" label="상태">
          <Select code="A0002" isAll></Select>
        </Form.Item>
        <Form.Item name="category" label="요청구분">
          <Select code="A0003" isAll></Select>
        </Form.Item>
        <Form.Item label="요청기간">
          <DateRangePicker></DateRangePicker>
        </Form.Item>
        <Form.Item name="work" label="업무구분">
          <Select code="A0004" isAll></Select>
        </Form.Item>
      </CommonSearchForm>

      {/* 조회 결과 */}
      <div className="kosme-page-section-heading">
        <h2>처리내역</h2>

        <span className="kosme-page-count">
          총 <strong>{data?.data.length ?? 0}</strong>건
        </span>
      </div>

      <div>
        <CommonGrid<Sample1>
          rowData={data?.data || []}
          columnDefs={columnDefs}
          height={327}
          loading={isLoading}
          showRowNumber={true}
          onRowClick={(row) => setSelectedRow(row)}
        />
      </div>
      <SamplePageDetail row={selectedRow}></SamplePageDetail>
    </section>
  );
}
