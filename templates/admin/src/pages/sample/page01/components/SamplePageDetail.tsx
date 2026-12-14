import { useEffect } from "react";
import {
  Button,
  CheckboxGroup,
  DatePicker,
  Form,
  FormGrid,
  Input,
  Select,
} from "@kosme/common/components";
import type { Sample1 } from "@/api/services/sampleApi";

type DetailValues = {
  title: string;
  requester: string;
  work: string[];
  kind: string;
  status: string;
  regDate: string;
};

export function SamplePageDetail({ row }: { row?: Sample1 }) {
  const [form] = Form.useForm<DetailValues>();

  useEffect(() => {
    form.resetFields();

    if (row) {
      form.setFieldsValue({
        title: row.title,
        requester: row.requester,
        work: row.work ? row.work.split(",") : [],
        kind: row.kind,
        status: row.status,
        regDate: row.regDate.slice(0, 10),
      });
    }
  }, [row, form]);

  const handleSave = (values: DetailValues) => {
    console.log("상세 입력값 >>> ", values);
  };

  return (
    <>
      {/* 상세 영역 제목 */}
      <div className="kosme-page-section-heading kosme-page-detail-heading">
        <h2 id="sample-detail-heading">개선요청</h2>

        <div className="kosme-page-actions">
          {/* <Button size="small" disabled>
            등록
          </Button> */}

          <Button
            type="primary"
            size="small"
            disabled={!row}
            onClick={() => form.submit()}
          >
            수정
          </Button>
        </div>
      </div>

      {/* 상세 입력 영역 */}
      <Form<DetailValues>
        form={form}
        disabled={!row}
        initialValues={{ work: [] }}
        onFinish={handleSave}
      >
        <FormGrid columns={2} columnGap={16} rowGap={8}>
          <Form.Item
            label="제목"
            name="title"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "제목을 입력하세요.",
              },
            ]}
          >
            <Input />
          </Form.Item>

          <Form.Item label="요청담당자" name="requester">
            <Input readOnly />
          </Form.Item>

          <Form.Item label="업무구분" name="work">
            <CheckboxGroup
              code="A0004"
              className="kosme-page-checks"
              disabled={!row}
            />
          </Form.Item>

          <Form.Item label="요청구분" name="kind">
            <Select disabled={!row} code="A0004" />
          </Form.Item>

          <Form.Item label="요청일자" name="regDate">
            <DatePicker disabled={!row} />
          </Form.Item>

          <Form.Item label="진행상태" name="status">
            <Select disabled={!row} code="A0002" />
          </Form.Item>
        </FormGrid>
      </Form>
    </>
  );
}
