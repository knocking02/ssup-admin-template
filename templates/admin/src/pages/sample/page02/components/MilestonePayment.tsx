import type { DataRow } from "@kosme/common";
import {
  Col,
  CommonGrid,
  Form,
  FormGrid,
  Input,
  Radio,
  Row,
  type CommonColDef,
} from "@kosme/common/components";

export default function MilestonePayment() {
  const [form] = Form.useForm();

  const handleSearch = (field: string) => (value: string) => {
    console.log("조회", field, value);
  };

  const columnDefs: CommonColDef<DataRow>[] = [
    {
      field: "col01",
      headerName: "회차 구분",
    },
    {
      field: "col02",
      headerName: "회차별 한도",
    },
    {
      field: "col03",
      headerName: "기지원 금액",
    },
    {
      field: "col04",
      headerName: "대여일자",
    },
    {
      field: "col05",
      headerName: "완료여부",
    },
  ];

  const options = [
    { label: "신규", value: "01" },
    { label: "기존", value: "02" },
  ];

  return (
    <>
      <div className="kosme-page-section-heading">
        <h2>마일스톤자금 지원현황</h2>
      </div>
      <Row>
        <Col span={12}>
          <Form form={form} labelCol={{ flex: "160px" }}>
            <FormGrid columns={2}>
              <Form.Item
                label="마일스톤등록여부"
                name="form01"
                labelCol={{ flex: "155px" }}
              >
                <Radio options={options} />
              </Form.Item>
              <Form.Item label="마일스톤관리번호" name="form02">
                <Input.Search onSearch={handleSearch("form02")} />
              </Form.Item>
            </FormGrid>
          </Form>
        </Col>
      </Row>
      <div style={{ height: 5 }}></div>
      <Row>
        <Col span={12}>
          <CommonGrid
            rowData={[]}
            columnDefs={columnDefs}
            height={250}
          ></CommonGrid>
        </Col>
      </Row>
    </>
  );
}
