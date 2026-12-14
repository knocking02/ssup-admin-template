import type { DataRow } from "@kosme/common";
import {
  Button,
  CommonGrid,
  DatePicker,
  Flex,
  Form,
  FormGrid,
  Input,
  MinusOutlined,
  PlusOutlined,
  Radio,
  Select,
  Space,
  type CommonColDef,
} from "@kosme/common/components";
import { useState } from "react";

export default function FundApplication02() {
  const [rowData, setRowData] = useState<DataRow[]>([
    {
      col01: "01",
      col02: "",
      col03: "01",
      col04: "01",
      col05: "부동산",
      col06: "집합건물",
      col07: "집합건물(구분등기)",
      col08: "경남 사천지점",
      col09: "500",
      col10: "",
    },
  ]);

  const facilityTotal = 0;
  const operationTotal = 500;

  const columnDefs: CommonColDef<DataRow>[] = [
    {
      field: "col01",
      headerName: "용도 구분",
      cellRenderer: (params) => {
        return <Select code="A0009" defaultValue={params.data?.col01}></Select>;
      },
    },
    {
      field: "col02",
      headerName: "시설 세부내역",
      cellRenderer: (params) => {
        return <Input.Search defaultValue={params.data?.col02} />;
      },
    },
    {
      field: "col03",
      headerName: "운전구분",
      cellRenderer: (params) => {
        return <Select code="A0010" defaultValue={params.data?.col03}></Select>;
      },
    },
    {
      field: "col04",
      headerName: "담보구분",
      cellRenderer: (params) => {
        return <Select code="A0011" defaultValue={params.data?.col04}></Select>;
      },
    },
    {
      field: "col05",
      headerName: "담보(대분류)",
      cellRenderer: (params) => {
        return <Input.Search defaultValue={params.data?.col05} />;
      },
    },
    {
      field: "col06",
      headerName: "담보(중분류)",
      cellRenderer: (params) => {
        return <Input.Search defaultValue={params.data?.col06} />;
      },
    },
    {
      field: "col07",
      headerName: "담보(소분류)",
      cellRenderer: (params) => {
        return <Input.Search defaultValue={params.data?.col07} />;
      },
      width: 170,
    },
    {
      field: "col08",
      headerName: "취급기관",
      cellRenderer: (params) => {
        return <Input.Search defaultValue={params.data?.col08} />;
      },
      width: 160,
    },
    {
      field: "col09",
      headerName: "신청금액",
      cellRenderer: (params) => {
        return <Input inputType="number" defaultValue={params.data?.col09} />;
      },
    },
    {
      field: "col10",
      headerName: "횟수한도사유",
      cellRenderer: (params) => {
        return <Input defaultValue={params.data?.col10} />;
      },
      width: 200,
    },
  ];

  const handleAddRow = () => {
    setRowData((prev) => [
      ...prev,
      {
        col01: "",
        col02: "",
        col03: "",
        col04: "",
        col05: "",
        col06: "",
        col07: "",
        col08: "",
        col09: "",
        col10: "",
      },
    ]);
  };

  const handleDeleteRow = () => {
    setRowData((prev) => prev.slice(0, -1));
  };

  /***************** 하단 Form 처리 *********************************/
  const [form] = Form.useForm();

  const required = [{ required: true }];

  const handleSearch = (field: string) => (value: string) => {
    console.log("조회", field, value);
  };

  return (
    <>
      <div className="kosme-page-section-heading">
        <div>
          <Space size="medium">
            <h2>용도별 자금신청 내역</h2>
            <div
              style={{
                color: "#1677ff",
                fontSize: 12,
                marginBottom: 4,
              }}
            >
              ※ 최대 3개 행까지 추가하실 수 있습니다.
            </div>
          </Space>
        </div>
        <div>
          <Space>
            <span>(단위: 백만원)</span>
            <Button color="primary" variant="outlined">
              투자자산 이력관리
            </Button>
            <Button
              color="primary"
              variant="outlined"
              icon={<PlusOutlined />}
              onClick={handleAddRow}
            >
              행추가
            </Button>
            <Button
              color="primary"
              variant="outlined"
              icon={<MinusOutlined />}
              onClick={handleDeleteRow}
            >
              행삭제
            </Button>
          </Space>
        </div>
      </div>

      <CommonGrid
        rowData={rowData}
        columnDefs={columnDefs}
        showRowNumber={true}
        height={200}
        summaryRowNumberColSpan={2}
        summaryRowNumberText="시설합계"
        pinnedBottomRowData={[
          {
            col02: String(facilityTotal),
            col06: "운전합계",
            col07: String(operationTotal),
          },
        ]}
      ></CommonGrid>

      <div style={{ height: 10 }}></div>

      <Form form={form} labelCol={{ flex: "120px" }}>
        <FormGrid columns={5} columnGap={4} rowGap={4}>
          <Form.Item label="운전한도예외사유" name="operatingLimitReason">
            <Input.Search onSearch={handleSearch("operatingLimitReason")} />
          </Form.Item>
          <Form.Item label="잔액한도예외사유" name="balanceLimitReason">
            <Input.Search onSearch={handleSearch("balanceLimitReason")} />
          </Form.Item>
          <Form.Item
            label="원전협력중소기업(부서평가)"
            name="nuclearCompany"
            labelCol={{ flex: "180px" }}
            rules={required}
          >
            <Input.Search onSearch={handleSearch("nuclearCompany")} />
          </Form.Item>
          <Form.Item
            label="정책 금융기관협의회 추천"
            name="financialRecommendation"
            labelCol={{ flex: "155px" }}
            rules={required}
          >
            <Radio code="CUS0001" />
          </Form.Item>
          <Form.Item label="사업장지원 예외사유" name="businessSupportReason">
            <Input.Search onSearch={handleSearch("businessSupportReason")} />
          </Form.Item>

          <Form.Item label="기업한도예외사유" name="companyLimitReason">
            <Input.Search onSearch={handleSearch("companyLimitReason")} />
          </Form.Item>
          <Form.Item label="스마트공장도입수준" name="smartFactoryLevel">
            <Select options={[]} />
          </Form.Item>
          <Form.Item
            label="최근 5년간 SIMS 누적 지원금액"
            labelCol={{ flex: "180px" }}
            required
          >
            <Flex align="center" gap={4}>
              <Form.Item name="simsSupportAmount" rules={required} noStyle>
                <Input inputType="numberInput" />
              </Form.Item>

              <span style={{ whiteSpace: "nowrap" }}>억원</span>
            </Flex>
          </Form.Item>
          <Form.Item
            label="수출 고성장기업 여부"
            name="exportGrowthCompany"
            labelCol={{ flex: "155px" }}
          >
            <Radio code="CUS0001" />
          </Form.Item>
        </FormGrid>

        <div
          style={{
            color: "#1677ff",
            fontSize: 12,
            marginTop: 12,
            marginBottom: 4,
          }}
        >
          ※ 관련기술명/해당기관/인증일자를 확인 후 입력해 주시기 바랍니다
        </div>

        <FormGrid columns={4} columnGap={4} rowGap={4}>
          <Form.Item
            label="R&D/특허 등 관련기술명"
            name="technologyName"
            labelCol={{ flex: "150px" }}
          >
            <Input />
          </Form.Item>

          <Form.Item label="해당기관코드" name="institutionCode">
            <Input.Search onSearch={handleSearch("institutionCode")} />
          </Form.Item>

          <Form.Item
            label="평가,등록,이전 등 인증일자"
            name="certificationDate"
            labelCol={{ flex: "160px" }}
          >
            <DatePicker />
          </Form.Item>

          <Form.Item label="R&D 사업명" name="rndProjectName">
            <Input />
          </Form.Item>
        </FormGrid>
      </Form>
    </>
  );
}
