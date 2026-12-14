import { customerSearch, companySearch } from "@kosme/common";
import {
  Checkbox,
  CommonSearchInput,
  DatePicker,
  Flex,
  Form,
  FormGrid,
  Input,
  Radio,
  Select,
} from "@kosme/common/components";

export default function FundApplication01() {
  const [form] = Form.useForm();

  const required = [{ required: true }];
  const span2 = { gridColumn: "span 2" };

  /** 조회 팝업 호출 */
  const handleSearch = (field: string) => (value: string) => {
    console.log("조회", field, value);
  };

  const defaultValue = {
    onlineApplyNo: "354552",
    managementNo: "201701327",
    customerNo: "216050310006101",
    industryCode: "25923_11",
    companyNo: "216050310006101",
    companyName: "한국표면처리(주)",
    representative: "이진옥",
    receiptDate: "2017-01-17",
    applicationNo: "354552",
    documentNo: "96",
    establishmentDate: "2014-08-01",
    employeeCount: "3",
    region: "01",
    reconsideration: "N",
    fundCategory1: "혁신창업사업회자",
    fundCategory2: "창업기반지원",
    fundCategory3: "창업기반지원",
    diagnosis: "01",
    preferentialReason: "해당없음",
    collaboration: "N",
    newIndustry: "N",
    restartup: "N",
  };

  return (
    <Form form={form} labelCol={{ flex: "120px" }} initialValues={defaultValue}>
      <FormGrid columns={4} columnGap={4} rowGap={2}>
        <Form.Item label="온라인신청번호" name="onlineApplyNo">
          <Input readOnly />
        </Form.Item>
        <Form.Item label="관리번호" name="managementNo">
          <Input readOnly />
        </Form.Item>

        <Form.Item label="기업고객번호" name="customerNo">
          <Input readOnly />
        </Form.Item>

        <Form.Item label="산업분류번호" name="industryCode">
          <Input readOnly />
        </Form.Item>
      </FormGrid>

      <Flex align="center" gap={8} style={{ margin: "8px 0" }}>
        <span style={{ color: "#ff4d4f" }}>
          ※ 기업의 주요 식별정보(법인번호, 사업자번호 등)가 실제와 일치함을
          확인하였습니다.
        </span>
        <Form.Item name="identifierConfirmed" valuePropName="checked" noStyle>
          <Checkbox aria-label="기업 식별정보 확인" />
        </Form.Item>
      </Flex>

      <FormGrid columns={4} columnGap={4} rowGap={2}>
        <Form.Item
          label="(중기부)재심여부"
          name="reconsideration"
          rules={required}
        >
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item
          label="진단연계 여부"
          name="diagnosis"
          rules={required}
          style={span2}
        >
          <Radio code="A0008" />
        </Form.Item>
        <Form.Item
          label="금리우대 사유"
          name="preferentialReason"
          rules={required}
        >
          <Input.Search
            readOnly
            onSearch={handleSearch("preferentialReason")}
          />
        </Form.Item>

        <Form.Item label="기업명" name="companyNo" rules={required}>
          <CommonSearchInput
            config={company}
            onSelect={(row) => console.log(row)}
          ></CommonSearchInput>
        </Form.Item>
        <Form.Item name="companyName">
          <Input readOnly aria-label="기업명" />
        </Form.Item>
        <Form.Item label="대표자" name="representative">
          <Input readOnly />
        </Form.Item>
        <Form.Item label="접수일자" name="receiptDate" rules={required}>
          <DatePicker />
        </Form.Item>

        <Form.Item label="온라인신청번호" name="applicationNo" rules={required}>
          <Input.Search onSearch={handleSearch("applicationNo")} />
        </Form.Item>
        <Form.Item label="문서접수번호" name="documentNo" rules={required}>
          <Input />
        </Form.Item>
        <Form.Item label="설립일자" name="establishmentDate">
          <DatePicker />
        </Form.Item>
        <Form.Item label="종업원수" name="employeeCount" rules={required}>
          <Input.Search onSearch={handleSearch("employeeCount")} />
        </Form.Item>

        <Form.Item
          label="융자신청서제출일"
          name="submissionDate"
          rules={required}
        >
          <DatePicker />
        </Form.Item>
        <Form.Item label="담당지역본부" name="region">
          <Select options={[{ label: "경남서부지부", value: "01" }]} />
        </Form.Item>
        <Form.Item label="협업지원사업 여부" name="collaboration">
          <Radio code="CUS0001" />
        </Form.Item>
        {/* 빈 컬럼 */}
        <div aria-hidden="true" />

        <Form.Item label="자금분류" required style={span2}>
          <Flex gap={4}>
            <Form.Item name="fundCategory1" rules={required} noStyle>
              <Input.Search
                style={{ flex: 1, minWidth: 0 }}
                onSearch={handleSearch("fundCategory1")}
              />
            </Form.Item>
            <Form.Item name="fundCategory2" noStyle>
              <Input.Search
                style={{ flex: 1, minWidth: 0 }}
                onSearch={handleSearch("fundCategory2")}
              />
            </Form.Item>
            <Form.Item name="fundCategory3" noStyle>
              <Input.Search
                style={{ flex: 1, minWidth: 0 }}
                onSearch={handleSearch("fundCategory3")}
              />
            </Form.Item>
          </Flex>
        </Form.Item>
        <Form.Item label="자금신청사유" name="fundReason">
          <Select options={[]} />
        </Form.Item>
        <Form.Item label="추가사유" name="additionalReason">
          <Select options={[]} />
        </Form.Item>

        <Form.Item label="추천서관리번호" name="recommendationNo">
          <Input.Search onSearch={handleSearch("recommendationNo")} />
        </Form.Item>
        <Form.Item label="사업전환승인번호" name="conversionNo">
          <Input.Search onSearch={handleSearch("conversionNo")} />
        </Form.Item>
        <Form.Item label="융자상환금해당" name="repayment">
          <Input.Search onSearch={handleSearch("repayment")} />
        </Form.Item>
        <Form.Item label="신규대출사유" name="newLoanReason">
          <Select options={[]} />
        </Form.Item>

        <Form.Item label="경보기업여부" name="warningCompany" rules={required}>
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="전액상환여부" name="fullRepayment">
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="융심위여부" name="loanReview">
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="집행예산" name="executionBudget">
          <Select options={[]} />
        </Form.Item>

        <Form.Item label="신산업분야 여부" name="newIndustry">
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="제3자 재평가" name="thirdPartyReview">
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item name="extraLookup">
          <Input.Search
            aria-label="추가 조회"
            onSearch={handleSearch("extraLookup")}
          />
        </Form.Item>
        <Form.Item label="초기 재창업자 여부" name="restartup">
          <Radio code="CUS0001" />
        </Form.Item>

        <Form.Item label="전자서류철 여부" name="electronicFile">
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="레전드 50+ 기업" name="legendCompany">
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="CGMP 추진기업" name="cgmp" rules={required}>
          <Radio code="CUS0001" />
        </Form.Item>
        <Form.Item label="항공운송여부" name="airTransport">
          <Select options={[]} />
        </Form.Item>
      </FormGrid>
    </Form>
  );
}
