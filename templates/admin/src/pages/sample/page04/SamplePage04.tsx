import { sampleApi } from "@/api/services/sampleApi";
import type { DataRow } from "@kosme/common";
import {
  Col,
  Row,
  Button,
  Form,
  FormGrid,
  Input,
  Flex,
  Select,
  Radio,
  type FormItemProps,
  type FormRules,
  messageBox,
} from "@kosme/common/components";
import { useApiMutation } from "@kosme/common/hooks";

const stateOptios = [
  { label: "열기", value: "open" },
  { label: "닫기", value: "close" },
];
const screenOptions = [
  { label: "기본형", value: "basic" },
  { label: "고객정보 모니터링형", value: "customer" },
  { label: "건강진단 집중형", value: "health" },
  { label: "자금지원 집중형", value: "fund" },
  { label: "직접대출 집중형", value: "loan" },
  { label: "업무별 대표지표 나열형", value: "business" },
  { label: "계량지표 집중형", value: "metrics" },
];

const rules: FormRules = {
  userName: [{ required: true, message: "사용자명을 입력해주세요." }],
  password: [{ required: true, message: "비밀번호를 입력해주세요." }],
  newPassword: [
    { required: true, message: "신규 비밀번호를 입력해주세요." },
    { min: 8, message: "8자 이상 입력해주세요." },
  ],
  confirmPassword: [
    { required: true, message: "신규 비밀번호 확인을 입력해주세요." },
  ],
  email: [{ type: "email", message: "메일주소 형식이 올바르지 않습니다." }],
  "mobile.prefix": [{ required: true, message: "앞자리를 선택해주세요." }],
  "mobile.middle": [
    { required: true, message: "중간번호를 입력해주세요." },
    { pattern: /^\d{3,4}$/, message: "3~4자리로 입력해주세요." },
  ],
  "mobile.last": [
    { required: true, message: "끝번호를 입력해주세요." },
    { pattern: /^\d{4}$/, message: "4자리로 입력해주세요." },
  ],
  mainScreen: [{ required: true, message: "메인화면을 선택해주세요." }],
};

export default function SamplePage04() {
  const [form] = Form.useForm();

  const defaultValue = {
    userId: "0103163",
    userName: "홍길동",
    department: "ICT운영실",
    email: "sample@example.com",
    phone: { prefix: "031", middle: "490", last: "1171" },
    mobile: { prefix: "010", middle: "1234", last: "5678" },
    menuState: "close",
    mainScreen: "health",
  };

  const { mutate, isPending } = useApiMutation({
    mutationFn: sampleApi.saveUserInfo,
    onSuccess: () => {
      form.resetFields(["password", "newPassword", "confirmPassword"]);
    },
  });

  const handleSave = (values: DataRow) => {
    messageBox.open({
      type: "confirm",
      message: "저장하시겠습니까",
      action: (val) => {
        if (val === "ok") {
          mutate(values);
        }
      },
    });
  };

  return (
    <Row gutter={[0, 8]}>
      <Col span={24}>
        <div className="kosme-page-heading">
          <h1>환경설정</h1>
          <div className="kosme-page-actions">
            <Button
              type="primary"
              size="small"
              loading={isPending}
              onClick={() => form.submit()}
            >
              저장
            </Button>
          </div>
        </div>
      </Col>

      <Col span={24}>
        <Form
          form={form}
          initialValues={defaultValue}
          rules={rules}
          onFinish={handleSave}
          labelCol={{ flex: "130px" }}
        >
          <Row gutter={[0, 8]}>
            <Col span={24}>
              <div className="kosme-page-section-heading">
                <h2>사용자 정보</h2>
              </div>
            </Col>
            <Col span={24}>
              <FormGrid columns={2}>
                <Form.Item label="사용자 ID" name="userId">
                  <Input readOnly />
                </Form.Item>
                <Form.Item label="사용자명" name="userName">
                  <Input />
                </Form.Item>

                <Form.Item label="비밀번호" name="password">
                  <Input type="password"></Input>
                </Form.Item>
                <div aria-hidden="true" />

                <Form.Item label="신규 비밀번호" name="newPassword">
                  <Input type="password"></Input>
                </Form.Item>
                <Form.Item label="신규 비밀번호 확인" name="confirmPassword">
                  <Input type="password"></Input>
                </Form.Item>

                <Form.Item label="회사명(부서명)" name="department">
                  <Input />
                </Form.Item>
                <Form.Item label="메일주소" name="email">
                  <Input />
                </Form.Item>

                <Form.Item label="전화번호">
                  <Flex gap={8}>
                    <Form.Item name={["phone", "prefix"]} noStyle>
                      <Select code="CUS0005" width={100} />
                    </Form.Item>
                    <Form.Item name={["phone", "middle"]} noStyle>
                      <Input
                        width={100}
                        inputType="numberInput"
                        maxLength={4}
                      />
                    </Form.Item>
                    <Form.Item name={["phone", "last"]} noStyle>
                      <Input
                        width={100}
                        inputType="numberInput"
                        maxLength={4}
                      />
                    </Form.Item>
                  </Flex>
                </Form.Item>

                <Form.Item label="핸드폰번호" required>
                  <Flex gap={8}>
                    <Form.Item name={["mobile", "prefix"]} noStyle>
                      <Select code="CUS0006" width={100} />
                    </Form.Item>
                    <Form.Item name={["mobile", "middle"]} noStyle>
                      <Input
                        width={100}
                        inputType="numberInput"
                        maxLength={4}
                      />
                    </Form.Item>
                    <Form.Item name={["mobile", "last"]} noStyle>
                      <Input
                        width={100}
                        inputType="numberInput"
                        maxLength={4}
                      />
                    </Form.Item>
                  </Flex>
                </Form.Item>
              </FormGrid>
            </Col>
            <Col span={24}>
              <div className="kosme-page-section-heading">
                <h2>메인화면 정보</h2>
              </div>
            </Col>
            <Col span={24}>
              <FormGrid columns={1}>
                <Form.Item label="메뉴상태" name="menuState">
                  <Radio options={stateOptios} />
                </Form.Item>
                <Form.Item label="메인화면 선택" name="mainScreen">
                  <Radio options={screenOptions} />
                </Form.Item>
              </FormGrid>
            </Col>
          </Row>
        </Form>
      </Col>
    </Row>
  );
}
