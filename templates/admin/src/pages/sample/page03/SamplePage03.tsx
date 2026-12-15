import type { DataRow } from "@kosme/common";
import {
  CommonGrid,
  CommonSearchForm,
  DatePicker,
  Form,
  Select,
  type CommonColumnDef,
} from "@kosme/common/components";
import { useState } from "react";
import ChartArea from "./components/ChartArea";

type SearchValues = {
  search01: string;
  search02: string;
  search03: string;
  search04: string;
  search05: string;
  search06: string;
  search07: string;
};

const defaults: SearchValues = {
  search01: "2026-08",
  search02: "",
  search03: "",
  search04: "01",
  search05: "",
  search06: "",
  search07: "100",
};

export default function SamplePage03() {
  const [searchParams, setSearchParams] = useState<SearchValues>(defaults);

  const columnDefs: CommonColumnDef<DataRow>[] = [
    {
      headerName: "조회구분1",
      field: "division",
      pinned: "left",
      width: 120,
    },
    {
      headerName: "전전년말(2024.01~12)",
      children: [
        { headerName: "업체", field: "company1", dataType: "number" },
        { headerName: "건수", field: "count1", dataType: "number" },
        { headerName: "직대잔액", field: "balance1", dataType: "number" },
        { headerName: "비중(%)", field: "ratio1", dataType: "number" },
      ],
    },
    {
      headerName: "전전년동월(2024.01~08)",
      children: [
        { headerName: "업체", field: "company2", dataType: "number" },
        { headerName: "건수", field: "count2", dataType: "number" },
        { headerName: "직대잔액", field: "balance2", dataType: "number" },
        { headerName: "비중(%)", field: "ratio2", dataType: "number" },
      ],
    },
    {
      headerName: "전년말(2025.01~12)",
      children: [
        { headerName: "업체", field: "company3", dataType: "number" },
        { headerName: "건수", field: "count3", dataType: "number" },
        { headerName: "직대잔액", field: "balance3", dataType: "number" },
        { headerName: "비중(%)", field: "ratio3", dataType: "number" },
      ],
    },
    {
      headerName: "전년동월(2025.01~8)",
      children: [
        { headerName: "업체", field: "company4", dataType: "number" },
        { headerName: "건수", field: "count4", dataType: "number" },
        { headerName: "직대잔액", field: "balance4", dataType: "number" },
        { headerName: "비중(%)", field: "ratio4", dataType: "number" },
      ],
    },
  ];

  const rowData: Record<string, string | number>[] = [
    {
      division: "전체",
      company1: 76124,
      count1: 107431,
      balance1: 15715805,
      ratio1: 0,
      company2: 77596,
      count2: 109703,
      balance2: 16384465,
      ratio2: 100,
      company3: 73229,
      count3: 104144,
      balance3: 15561344,
      ratio3: 100,
      company4: 76021,
      count4: 108194,
      balance4: 16189180,
      ratio4: 100,
    },
  ];

  const handleSearch = (values: SearchValues) => {
    console.log("SearchValues >>> ", values);
    setSearchParams(values);
  };
  return (
    <div className="kosme-page">
      <CommonSearchForm<SearchValues>
        title="직접대출 잔액현황"
        initialValues={defaults}
        columns={4}
        onSearch={handleSearch}
      >
        <Form.Item name="search01" label="기준년월">
          <DatePicker type="month"></DatePicker>
        </Form.Item>
        <Form.Item name="search02" label="조회구분1">
          <Select options={[{ label: "업체", value: "01" }]} isAll></Select>
        </Form.Item>
        <Form.Item name="search03" label="투용자복합금융">
          <Select options={[{ label: "금융", value: "01" }]} isAll></Select>
        </Form.Item>
        <Form.Item name="search04" label="중진/소공">
          <Select options={[{ label: "중진기금", value: "01" }]} isAll></Select>
        </Form.Item>
        <Form.Item name="search05" label="본부선택">
          <Select
            options={[{ label: "중소벤처기업진흥공단", value: "01" }]}
            isAll
          ></Select>
        </Form.Item>
        <Form.Item name="search06" label="정상/사고">
          <Select
            options={[
              { label: "정상", value: "01" },
              { label: "사고", value: "02" },
            ]}
            isAll
          ></Select>
        </Form.Item>
        <Form.Item name="search07" label="단위">
          <Select
            options={[
              { label: "백만원", value: "100" },
              { label: "천만원", value: "1000" },
            ]}
            isAll
          ></Select>
        </Form.Item>
      </CommonSearchForm>

      <div className="kosme-page-section-heading">
        <h2>직접대출 잔액현황</h2>

        <span className="kosme-page-count">
          총 <strong>0</strong>건 (단위: 백만원, 건수, %)
        </span>
      </div>

      <div>
        <CommonGrid
          rowData={rowData}
          columnDefs={columnDefs}
          height={280}
          loading={false}
          pinnedBottomRowData={[
            {
              division: "합계",
              company1: 76124,
              count1: 107431,
              balance1: 15715805,
              ratio1: 0,
              company2: 77596,
              count2: 109703,
              balance2: 16384465,
              ratio2: 100,
              company3: 73229,
              count3: 104144,
              balance3: 15561344,
              ratio3: 100,
              company4: 76021,
              count4: 108194,
              balance4: 16189180,
              ratio4: 100,
            },
          ]}
        />
      </div>
      <div style={{ height: 10 }}></div>
      <ChartArea />
    </div>
  );
}
