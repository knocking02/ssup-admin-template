import {
  Button,
  MarkupTable,
  messageBox,
  Radio,
} from "@kosme/common/components";
import { useId, useState } from "react";

// 업력
const businessAgeOptions = [
  { label: "3년이상", value: "3년이상" },
  { label: "3년미만", value: "3년미만" },
  { label: "예비창업", value: "예비창업" },
];

// 자산
const assetOptions = [
  { label: "일반", value: "일반" },
  { label: "소자산", value: "소자산" },
];

// 제조
const manufacturingOptions = [
  { label: "일반", value: "제조/일반" },
  { label: "기술개발형", value: "제조/기술개발형" },
  { label: "기술도입형", value: "제조/기술도입형" },
  { label: "임가공형", value: "제조/임가공형" },
];

// 서비스업
const serviceOptions = [
  { label: "관광업", value: "서비스업/관광업" },
  { label: "음식점업", value: "서비스업/음식점업" },
  { label: "문화콘텐츠업", value: "서비스업/문화콘텐츠업" },
  { label: "지식기반서비스업", value: "서비스업/지식기반서비스업" },
  { label: "기타서비스업", value: "서비스업/기타서비스업" },
];

// 바이오
const bioOptions = [
  { label: "제조업", value: "바이오/제조업" },
  { label: "서비스업", value: "바이오/서비스업" },
];

// 기타
const otherIndustryOptions = [
  { label: "정보처리업", value: "기타/정보처리업" },
  { label: "건설업", value: "기타/건설업" },
  { label: "도매업", value: "기타/도매업" },
  { label: "소매업", value: "기타/소매업" },
];

// 신용정보통합조회
const creditTypeOptions = [
  { label: "법인", value: "법인" },
  { label: "사업자", value: "사업자" },
  { label: "개인", value: "개인" },
];

// 1금융권
const firstBankOptions = [
  { label: "1금융권(법인)", value: "1금융권(법인)" },
  { label: "1금융권(사업자)", value: "1금융권(사업자)" },
  { label: "1금융권(개인)", value: "1금융권(개인)" },
];

// 2금융권
const secondBankOptions = [
  { label: "2금융권(법인)", value: "2금융권(법인)" },
  { label: "2금융권(사업자)", value: "2금융권(사업자)" },
  { label: "2금융권(개인)", value: "2금융권(개인)" },
];

export default function SampleLeft05() {
  const industryName = useId();
  const loanName = useId();
  const [industry, setIndustry] = useState("");
  const [loan, setLoan] = useState("1금융권(법인)");

  const showPending = (name: string) => {
    messageBox.open({
      type: "alert",
      message: name + " 기능은 연동 전입니다.",
    });
  };

  return (
    <MarkupTable bordered fixed hoverable={false} size="small" striped={false}>
      <colgroup>
        <col width="56" />
        <col />
        <col width="60" />
      </colgroup>
      <thead>
        <tr>
          <th scope="col" colSpan={3}>
            준비서류
          </th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">1</th>
          <td>온라인 자가진단</td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("온라인 자가진단 링크")}
            >
              링크
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">2</th>
          <td>융자신청서</td>
          <td>
            <Button size="small" onClick={() => showPending("융자신청서 링크")}>
              링크
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">3</th>
          <td>
            <strong>휴폐업조회</strong> <br /> 국세청(https://www.hometex.go.kr)
          </td>
          <td>
            <Button
              size="small"
              href="https://www.hometax.go.kr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              조회
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">4</th>
          <td>
            <strong>실태조사서</strong>
            <br />
            업력(3종류){" "}
            <Radio defaultValue="3년이상" options={businessAgeOptions} />
            <br />
            자산(2종류) <Radio aria-label="자산" options={assetOptions} />
            <br />
            업종
            <br />
            <MarkupTable>
              <colgroup>
                <col width="80" />
                <col />
              </colgroup>
              <tbody>
                <tr>
                  <th scope="row">제조</th>
                  <td>
                    <Radio
                      name={industryName}
                      value={industry}
                      onChange={(value) => setIndustry(value)}
                      options={manufacturingOptions}
                    />
                  </td>
                </tr>
                <tr>
                  <th scope="row">서비스업</th>
                  <td>
                    <Radio
                      name={industryName}
                      value={industry}
                      onChange={(value) => setIndustry(value)}
                      options={serviceOptions}
                    />
                  </td>
                </tr>
                <tr>
                  <th scope="row">바이오</th>
                  <td>
                    <Radio
                      name={industryName}
                      value={industry}
                      onChange={(value) => setIndustry(value)}
                      options={bioOptions}
                    />
                  </td>
                </tr>
                <tr>
                  <th scope="row">기타</th>
                  <td>
                    <Radio
                      name={industryName}
                      value={industry}
                      onChange={(value) => setIndustry(value)}
                      options={otherIndustryOptions}
                    />
                  </td>
                </tr>
              </tbody>
            </MarkupTable>
          </td>
          <td>
            <Button size="small" onClick={() => showPending("실태조사서 인쇄")}>
              인쇄
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">5</th>
          <td>
            신용정보통합조회{" "}
            <Radio defaultValue="법인" options={creditTypeOptions} />
          </td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("신용정보통합조회 인쇄")}
            >
              인쇄
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">6</th>
          <td>
            기업일일여신조회
            <br />
            <Radio
              name={loanName}
              value={loan}
              onChange={(value) => setLoan(value)}
              options={firstBankOptions}
            />
            <br />
            <Radio
              name={loanName}
              value={loan}
              onChange={(value) => setLoan(value)}
              options={secondBankOptions}
            />
          </td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("기업일일여신조회 인쇄")}
            >
              인쇄
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">7</th>
          <td>
            기업요약보고서
            <br />
            중소기업통합관리시스템
          </td>
          <td>
            <Button
              size="small"
              href="https://www.sims.go.kr/"
              target="_blank"
              rel="noopener noreferrer"
            >
              링크
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">8</th>
          <td>공단지원현황</td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("공단지원현황 인쇄")}
            >
              인쇄
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">9</th>
          <td>신용위험평가표</td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("신용위험평가표 인쇄")}
            >
              인쇄
            </Button>
          </td>
        </tr>
        <tr>
          <th scope="row">10</th>
          <td>신용정보활용동의서</td>
          <td>
            <Button
              size="small"
              onClick={() => showPending("신용정보활용동의서 인쇄")}
            >
              인쇄
            </Button>
          </td>
        </tr>
      </tbody>
    </MarkupTable>
  );
}
