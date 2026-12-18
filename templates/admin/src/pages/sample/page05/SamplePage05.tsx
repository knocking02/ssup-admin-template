import { companySearch, type DataRow } from "@kosme/common";
import {
  Col,
  CommonSearchForm,
  CommonSearchInput,
  Form,
  Input,
  Row,
} from "@kosme/common/components";
import { useState } from "react";
import SampleLeft05 from "./components/SampleLeft05";
import SampleRight05 from "./components/SampleRight05";

export default function SamplePage05() {
  const [searchParams, setSearchParams] = useState<DataRow>({});

  const handleSearch = (values: DataRow) => {
    console.log("SearchValues >>> ", values);
    setSearchParams(values);
  };

  return (
    <Row gutter={[0, 16]}>
      <Col span={24}>
        <CommonSearchForm
          title="관련서류 출력"
          onSearch={handleSearch}
          columns={4}
        >
          <Form.Item name="search01" label="기업명">
            <CommonSearchInput config={companySearch}></CommonSearchInput>
          </Form.Item>
          <Form.Item name="search02" label="법인번호">
            <Input />
          </Form.Item>
          <Form.Item name="search03" label="사업자번호">
            <Input />
          </Form.Item>
          <Form.Item name="search04" label="주민등록번호">
            <Input />
          </Form.Item>
        </CommonSearchForm>
      </Col>
      <Col span={24}>
        <Row gutter={[8, 0]}>
          <Col span={12}>
            <SampleLeft05 />
          </Col>
          <Col span={12}>
            <SampleRight05 />
          </Col>
        </Row>
      </Col>
    </Row>
  );
}
